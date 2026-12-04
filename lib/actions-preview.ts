/**
 * Stand-ins for the server actions in the static preview, where there is no server.
 * Forms never reach these: useServerForm intercepts the submit and shows the preview notice.
 */
import type { FormState } from './consent';

const inactive = async (): Promise<FormState> => ({ status: 'error', message: 'Forms are not active on this preview.' });

export const requestViewing = inactive;
export const requestReport = inactive;
export const sendOwnerEnquiry = inactive;
export const requestMembershipAction = inactive;
export const requestSignInLink = inactive;
export const completeSignIn = inactive;
export const signOut = async () => {};
