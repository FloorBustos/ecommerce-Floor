import { ILoginProps, IRegisterProps } from "@/types";

const APIURL = process.env.NEXT_PUBLIC_API_URL;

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

export async function login(userData: ILoginProps) {
  const res = await fetch(`${APIURL}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  if (!res.ok) return null;

  const data = await res.json();

  if (data.token && data.user) {
    return data;
  }
  return null;
}