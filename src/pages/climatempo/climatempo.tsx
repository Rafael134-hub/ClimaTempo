import { useState, useEffect } from "react";
import { FormCity } from "../../components/form/form";

export function ClimaTempo() {

    const [conteudo, setConteudo] = useState<any>('');
    const [searchCity, setSearchCity] = useState<boolean>(true);
  
    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === "Enter") {
                setSearchCity(true);
            }
        }
        window.addEventListener("keydown", handleKeyDown);

    }, []);

    let corGradiente = '';

    if(conteudo){
        if(conteudo.current.temp_c > 50){
            corGradiente = 'bg-gradient-to-b from-[#D87414] to-[#123946]';
        } else if(conteudo.current.temp_c > 45){
            corGradiente = 'bg-gradient-to-b from-[#E38021] to-[#123946]';
        } else if(conteudo.current.temp_c > 40){
            corGradiente = 'bg-gradient-to-b from-[#EE9036] to-[#123946]';
        } else if(conteudo.current.temp_c > 35){
            corGradiente = 'bg-gradient-to-b from-[#EA913B] to-[#123946]';
        } else if(conteudo.current.temp_c > 30){
            corGradiente = 'bg-gradient-to-b from-[#E8974A] to-[#123946]';
        } else if(conteudo.current.temp_c > 25){
            corGradiente = 'bg-gradient-to-b from-[#E9A25E] to-[#123946]';
        } else if(conteudo.current.temp_c > 20){
            corGradiente = 'bg-gradient-to-b from-[#F5B374] to-[#123946]';
        } else if(conteudo.current.temp_c > 15){
            corGradiente = 'bg-gradient-to-b from-[#FFBF81] to-[#123946]';
        } else if(conteudo.current.temp_c > 10){
            corGradiente = 'bg-gradient-to-b from-[#FFC893] to-[#123946]';
        } else if(conteudo.current.temp_c > 5){
            corGradiente = 'bg-gradient-to-b from-[#FFD4AA] to-[#123946]';
        } else if(conteudo.current.temp_c > 0){
            corGradiente = 'bg-gradient-to-b from-[#FFFFFF] to-[#123946]';
        } else if(conteudo.current.temp_c > -5){
            corGradiente = 'bg-gradient-to-b from-[#b8bbeb] to-[#123946]';
        } else if(conteudo.current.temp_c > -10){
            corGradiente = 'bg-gradient-to-b from-[#939ac5] to-[#123946]';
        } else if(conteudo.current.temp_c > -15){
            corGradiente = 'bg-gradient-to-b from-[#6d78a0] to-[#123946]';
        } else if(conteudo.current.temp_c > -20){
            corGradiente = 'bg-gradient-to-b from-[#48577b] to-[#123946]';
        } else {
            corGradiente = 'bg-gradient-to-b from-[#242C56] to-[#123946]';
        }
    }
    

    return (
        <main
            id='pagina'
            className={`${searchCity ? 'bg-gradient-to-b from-gray-100 to-gray-900' : `${corGradiente}`}  min-h-[100vh] flex flex-col items-center justify-center`}>

            {
                !searchCity ?

                    <div className="flex flex-col items-center justify-center">
                        <h1 className="font-bold text-5xl text-white mb-[10rem]">
                            {conteudo ? `${conteudo.location.name}, ${conteudo.location.region},  ${conteudo.location.country}` : ''}
                        </h1>

                        <div className="grid grid-cols-4 gap-[4rem] w-[80vw] place-items-center">
                            <article className="bg-white p-[1.5rem] rounded-3xl w-[20rem] h-[10rem] flex flex-col items-center justify-center">
                                <h2 className="text-xl mb-[2rem]">
                                    Current date and time
                                </h2>

                                <p className="text-3xl">
                                    {conteudo ? conteudo.location.localtime : ''}
                                </p>

                            </article>

                            <article className="bg-white p-[1.5rem] rounded-3xl w-[20rem] h-[10rem] flex flex-col items-center justify-center">
                                <h2 className="text-xl mb-[2rem]">
                                    Current temperature (C°)
                                </h2>
                                <p className="text-3xl">
                                    {conteudo ? conteudo.current.temp_c : ''}
                                </p>

                            </article>

                            <article className="bg-white p-[1.5rem] rounded-3xl w-[20rem] h-[10rem] flex flex-col items-center justify-center">
                                <img
                                    className="max-h-[100%] w-[4rem] mb-2rem"
                                    src={conteudo ? conteudo.current.condition.icon : ''}
                                />

                                <p className="text-3xl">
                                    {conteudo ? conteudo.current.condition.text : ''}
                                </p>

                            </article>

                            <article className="bg-white p-[1.5rem] rounded-3xl w-[20rem] h-[10rem] flex flex-col items-center justify-center">

                                <h2 className="text-xl mb-[2rem]">
                                    Humidity (%)
                                </h2>

                                <p className="text-3xl">
                                    {conteudo ? conteudo.current.humidity : ''}
                                </p>

                            </article>

                            <article className="bg-white p-[1.5rem] rounded-3xl w-[20rem] h-[10rem] flex flex-col items-center justify-center">
                                <h2 className="text-xl mb-[2rem]">
                                    Feels like (C°)
                                </h2>

                                <p className="text-3xl">
                                    {conteudo ? conteudo.current.feelslike_c : ''}
                                </p>

                            </article>

                            <article className="bg-white p-[1.5rem] rounded-3xl w-[20rem] h-[10rem] flex flex-col items-center justify-center">
                                <h2 className="text-xl mb-[2rem]">
                                    Wind (Kp/h)
                                </h2>

                                <p className="text-3xl">
                                    {conteudo ? conteudo.current.wind_kph : ''}
                                </p>

                            </article>

                            <article className="bg-white p-[1.5rem] rounded-3xl w-[20rem] h-[10rem] flex flex-col items-center justify-center">
                                <h2 className="text-xl mb-[2rem]">
                                    Last updated
                                </h2>

                                <p className="text-3xl">
                                    {conteudo ? conteudo.current.last_updated : ''}
                                </p>
                            </article>

                        </div>

                    </div>

                    :

                    <FormCity
                        setData={setConteudo}
                        setSearchCity={setSearchCity}
                    />
            }

        </main>
    )
}