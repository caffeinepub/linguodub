import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Job {
    id: string;
    status: JobStatus;
    createdAt: bigint;
    errorMessage?: string;
    updatedAt: bigint;
    targetLanguage: string;
    sourceBlobId: string;
    resultBlobId?: string;
}
export enum JobStatus {
    pending = "pending",
    completed = "completed",
    processing = "processing",
    failed = "failed"
}
export interface backendInterface {
    createTranslationJob(sourceBlobId: string, targetLanguage: string): Promise<string>;
    getCompletedJobs(): Promise<Array<Job>>;
    getFailedJobs(): Promise<Array<Job>>;
    getJob(id: string): Promise<Job>;
    getPendingJobs(): Promise<Array<Job>>;
    listJobs(): Promise<Array<Job>>;
    updateJobStatus(id: string, status: JobStatus, resultBlobId: string | null, errorMessage: string | null): Promise<void>;
}
