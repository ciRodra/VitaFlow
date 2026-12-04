// Motivos de "Não realizei" (códigos do contrato da API).
export const REASONS = [
  { code: 'FORGOT', label: 'Esqueci' },
  { code: 'NO_MEDICATION', label: 'Não consegui obter o medicamento', onlyFor: ['MEDICATION'] },
  { code: 'DID_NOT_UNDERSTAND', label: 'Não entendi a orientação' },
  { code: 'CHOSE_NOT_TO', label: 'Preferi não realizar' },
  { code: 'OTHER', label: 'Outro motivo' },
  { code: 'PREFER_NOT_TO_SAY', label: 'Prefiro não informar' },
];

// Motivos que fazem sentido para o tipo da tarefa (ex.: "obter o medicamento" só para remédios).
export function reasonsFor(type) {
  return REASONS.filter((r) => !r.onlyFor || r.onlyFor.includes(type));
}

export const REASON_LABELS = Object.fromEntries(REASONS.map((r) => [r.code, r.label]));
