export function jsonResponse(
    data: string | Record<string, unknown> | null,
    code: number = 200
) {
    return new Response(JSON.stringify(data), {
        headers: {
            "Content-Type": "application/json"
        },
        status: code
    });
}
