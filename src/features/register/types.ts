export interface IndividualFormData {
    name:string;
    username: string;
    email: string;
    password: string;
    agreement: boolean;
}

export interface LegalFormData {
    fullName: string;
    email: string;
    organization: string;
    inn: string;
    password: string;
    agreement: boolean;
}