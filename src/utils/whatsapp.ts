import { businessConfig } from '@/config/business';
import type { ConsultationFormValues, PartnershipFormValues } from '@/types';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDefaultWhatsAppMessage(): string {
  return 'Hello Krishna Insurance, I would like expert guidance on choosing the right insurance plan.';
}

export function buildConsultationMessage(
  values: ConsultationFormValues
): string {
  return [
    'Hello Krishna Insurance,',
    '',
    'I would like to request an insurance consultation.',
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Mobile Number: ${values.mobileNumber.trim()}`,
    `Insurance Type: ${values.insuranceType}`,
    `Requirement: ${values.requirement.trim()}`,
    '',
    'Please share expert guidance and suitable plan options.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildPartnershipDirectMessage(): string {
  return [
    'Hello Krishna Insurance,',
    '',
    'I am interested in becoming an Insurance Business Partner / Collaboration opportunity.',
    '',
    'Please share the collaboration details and onboarding process.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildPartnershipFormMessage(
  values: PartnershipFormValues
): string {
  const infoText = values.additionalInfo?.trim() || 'Not provided';

  return [
    'Hello Krishna Insurance,',
    '',
    'I am interested in collaborating as an Insurance Business Partner.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Mobile: ${values.mobileNumber.trim()}`,
    `Email: ${values.email.trim()}`,
    `City: ${values.city.trim()}`,
    `State: ${values.state.trim()}`,
    `Profession: ${values.currentProfession.trim()}`,
    `Experience: ${values.experience}`,
    `Additional Information: ${infoText}`,
    '',
    'Please share the collaboration details and next steps.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildClaimAssistanceMessage(): string {
  return [
    'Hello Krishna Insurance,',
    '',
    'I need assistance with an insurance claim / policy servicing request.',
    '',
    'Please guide me on the next steps.',
  ].join('\n');
}

export function openWhatsAppChat(message: string): void {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
