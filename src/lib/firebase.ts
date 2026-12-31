import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDocFromServer,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export const INQUIRY_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 120,
  emailMax: 180,
  companyMax: 160,
  descriptionMin: 15,
  descriptionMax: 4000,
  urlMax: 300,
} as const;

export const INQUIRY_TYPE_OPTIONS = [
  'Graphic & Visual Design',
  'Brand & Product Design',
  'UI/UX & Digital Product Development',
  'Content Writing & Copywriting',
  'AI Business Automation',
  'AI Agent Systems',
  'AI-Powered Marketing & Growth',
  'Business Intelligence & Digital Solutions',
  'Custom Technology Solutions',
  'Partnership & Collaboration',
  'General Inquiry',
  'Other',
] as const;

export const PROJECT_BUDGET_OPTIONS = [
  'Not yet determined',
  'Under $500',
  '$500–$1,500',
  '$1,500–$5,000',
  '$5,000–$10,000',
  '$10,000+',
  'Prefer to discuss',
] as const;

export const PROJECT_TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 2–4 weeks',
  'Within 1–3 months',
  '3+ months',
  'Still exploring',
] as const;

export const COMMUNICATION_OPTIONS = [
  'Email',
  'WhatsApp',
  'Schedule a meeting',
] as const;

export type InquiryPayload = {
  fullName: string;
  businessEmail: string;
  company?: string;
  inquiryType: (typeof INQUIRY_TYPE_OPTIONS)[number];
  projectBudget?: (typeof PROJECT_BUDGET_OPTIONS)[number];
  projectTimeline: (typeof PROJECT_TIMELINE_OPTIONS)[number];
  description: string;
  websiteUrl?: string;
  preferredCommunication: (typeof COMMUNICATION_OPTIONS)[number];
  privacyConsent: true;
  source: 'contact_page' | 'inquiry_modal';
};

function generateInquiryId(): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '')
      : `${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  return `inq_${randomPart}`;
}

export async function submitInquiryToFirestore(payload: InquiryPayload): Promise<string> {
  const inquiryId = generateInquiryId();
  const path = `inquiries/${inquiryId}`;

  const docData: Record<string, unknown> = {
    fullName: payload.fullName.trim().slice(0, INQUIRY_LIMITS.fullNameMax),
    businessEmail: payload.businessEmail.trim().slice(0, INQUIRY_LIMITS.emailMax),
    inquiryType: payload.inquiryType,
    projectTimeline: payload.projectTimeline,
    description: payload.description.trim().slice(0, INQUIRY_LIMITS.descriptionMax),
    preferredCommunication: payload.preferredCommunication,
    privacyConsent: true,
    status: 'new',
    source: payload.source,
    createdAt: serverTimestamp(),
  };

  if (payload.company && payload.company.trim().length > 0) {
    docData.company = payload.company.trim().slice(0, INQUIRY_LIMITS.companyMax);
  }
  if (payload.projectBudget) {
    docData.projectBudget = payload.projectBudget;
  }
  if (payload.websiteUrl && payload.websiteUrl.trim().length > 0) {
    docData.websiteUrl = payload.websiteUrl.trim().slice(0, INQUIRY_LIMITS.urlMax);
  }

  try {
    await setDoc(doc(db, 'inquiries', inquiryId), docData);
    return inquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
