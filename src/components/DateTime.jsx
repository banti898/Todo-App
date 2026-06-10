import { useEffect, useState } from 'react';

export const DateTime = () => {

     const [dateTime, setDateTime] = useState("");

     useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const FormatingDate = now.toLocaleDateString();
            const FormatingTime = now.toLocaleTimeString();
            setDateTime(`${FormatingDate} - ${FormatingTime}`);
        }, 1000);

        return () => clearInterval(interval);

    }, []);
    return(
        <h2 className="datetime">{dateTime}</h2>
    )
}