import { ILoginProps, IRegisterProps } from "@/types";

const APIURL = process.env.NEXT_PUBLIC_API_URL;

// Registro de usuario
export async function register(userData: IRegisterProps) {
    try {
        const response = await fetch(`${APIURL}/users/register`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        const parsedResponse = await response.json();

        if (parsedResponse.name) {
            return parsedResponse; // éxito
        } else {
            return null; // error
        }
    } catch (error: any) {
        throw new Error(error);
    }
}

// Login de usuario
export async function login(userData: ILoginProps) {
    try {
        const response = await fetch(`${APIURL}/users/login`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        const parsedResponse = await response.json();

        if (parsedResponse.login) {
            return parsedResponse; // éxito
        } else {
            return null; // error
        }
    } catch (error: any) {
        throw new Error(error);
    }
}
