import { useLocation, useNavigate } from 'react-router-dom';
import Logo from '../assets/Logo-Quiz_1.png';

export default function Result() {
    const navigate = useNavigate();
    const location = useLocation();
    const { score = 0, total = 0} = location.state || {};

    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const errors = total - score;

    function getMessage() {
        if (percentage === 100) return "Parabéns!! Você é o Albert Einstein da Geração Z!!"
        if (percentage >= 80) return "Aí sim hein! Ganhou mais 500 de aura!";
        if (percentage >= 60) return "Tá começando a trabalhar esse amendoim que tu chama de cérebro!!!";
        if (percentage >= 40) return "Não desista! Os melhores sempre persistem!";
        return "Puts... não foi dessa vez mano, mas continua!!";
    }

    return (
        <div className="min-h-screen bg-black flex flex-col">
            <header className="flex justify-center py-8">
                <img src={Logo} alt="Logo Quiz" className="w-24 h-auto"/>
            </header>

            <main className="flex-1 bg-[#5b2b90] rounded-t-3xl px-6 pt-12 pb-8 flex flex-col items-center text-center">
                <div className="mb-8">
                    <div className="text-6xl font-black text-yellow-300 mb-2">
                        {percentage}%
                    </div>

                    <div className="flex justify-center gap-8 mb-4">
                        <div>
                            <p className="text-white text-lg font-bold">
                                Acertos
                            </p>
                            <p className="text-yellow-300 text-3xl font-black">
                                {score}
                            </p>
                        </div>

                        <div>
                            <p className="text-white text-lg font-bold">
                                Erros
                            </p>
                            <p className="text-red-400 text-3xl font-black">
                                {errors}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl px-6 py-8 w-full max-w-sm mb-8">
                    <p className="text-black text-xl font-bold">
                        {getMessage()}
                    </p>
                </div>

                <button
                onClick={() => navigate("/")}
                className="bg-yellow-300 text-black font-bold rounded-full px-10 py-3 text-lg hover:bg-yellow-400 transition"
                >
                    Voltar ao Início
                </button>
            </main>

        </div>
    );
}