const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export const getResume = async () => {
    const response = await fetch(`${SERVER_URL}/api/resume`, {
        cache: "no-store",
    });
    return response.json();
};
