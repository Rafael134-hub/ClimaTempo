import { useState } from "react";
import axios from "axios";

interface WeatherData {
    current: {
        condition: {
            text: string;
            icon: string;
        };
        temp_c: number;
        humidity: number;
        wind_kph: number;
        feelslike_c: number;
        last_updated: string;
    };

    location: {
        name: string;
        region: string;
        country: string;
        localtime: string;
    }

    forecast: {

    }
}

interface FormCityProps {
    setData: (data: WeatherData) => void;
    setSearchCity: (data: boolean) => void;
}

export function FormCity({ setData, setSearchCity }: FormCityProps) {
    const apiKey: string = 'ce31b602de8641b6abe113630252507';
    const [city, setCity] = useState<string>('');
    const [error, setError] = useState('')

    async function getData(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            const response = await axios.get<WeatherData>(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&lang=en`);
            setData(response.data);
            setSearchCity(false);
        } catch {
            setError('The city you entered is invalid. Please try again with a valid one.')
        }

    }

    return (
        <form
            onSubmit={getData}
            className="bg-white p-[2rem] pt-[3rem] pb-[3rem] rounded-4xl w-[34vw] h-[36vh] flex flex-col items-center justify-between"
        >
            <fieldset className="w-full flex flex-col items-center justify-between">
                <legend className="font-bold text-2xl text-center mb-[1rem]">
                    Type the city for the desired weather
                </legend>

                {
                    error ?

                        <p className="text-red-500 h-[2rem]">
                            {error}
                        </p>

                        :

                        <p className="h-[2rem]">

                        </p>
                }


                <input
                    className="w-[80%] border-2 h-[2.8rem] rounded-2xl p-[1rem] mt-[1.5rem] focus:border-amber-600"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Type the city name"
                />
            </fieldset>

            <button
                type="submit"
                className="bg-black text-white p-[0.7rem] w-[80%] rounded-xl cursor-pointer hover:bg-gray-500"
            >
                Send
            </button>
        </form>
    )
}