export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetHolidayInput {
	/** 조회할 연도입니다. 1900~2200 사이 4자리 숫자입니다. 예: `2026`. */
	year: string;
	/** 조회할 월입니다. 1~12 사이 숫자이며 `2`와 `02` 모두 받습니다. */
	month: string;
}
/** 공휴일 조회 */
export function getHoliday(input: GetHolidayInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getHoliday(input: GetHolidayInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getHoliday;
export default main;
