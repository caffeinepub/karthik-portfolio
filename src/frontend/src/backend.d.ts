import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface ContactSubmission {
    id: Principal;
    serviceType: ServiceType;
    name: FullName;
    email: string;
    message: string;
    timestamp: Time;
}
export interface FullName {
    first: string;
    last: string;
}
export enum ServiceType {
    other = "other",
    feedback = "feedback",
    supportRequest = "supportRequest",
    generalInquiry = "generalInquiry"
}
export interface backendInterface {
    getAllSubmissions(): Promise<Array<ContactSubmission>>;
    submitContactForm(first: string, last: string, email: string, serviceType: ServiceType, message: string): Promise<void>;
}
