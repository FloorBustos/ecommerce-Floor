const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function createOrder(token: string, products: number[]) {
    try {
        const response = await fetch(`${APIURL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: token
            },
            body: JSON.stringify({ products })
        });

        const data = await response.json();

        if (!response.ok) {
           
            return { success: false, message: data?.message || "The purchase could not be made." };
        }

        return { success: true, message: data?.message || "The purchase was made successfully." };

    } catch (error: any) {
        return { success: false, message: error.message || "An unexpected error occurred." };
    }
}

export async function getOrders(token: string) {
  try {
    const response = await fetch(`${APIURL}/users/orders`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token
      }
    });

    if (response.ok) {
      // Cuando la respuesta es exitosa devuelvo los datos
      return await response.json();
    } else {
      // Cuando no es exitosa, muestro alerta y devuelvo un array vacío para evitar errores
      alert("The purchase could not be made.");
      return [];
    }
  } catch (error: any) {
    alert("Purchase failed: " + error.message || error);
    // Devuelvo array vacío para no romper el componente
    return [];
  }
}
