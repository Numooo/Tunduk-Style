import { Youtube, Instagram, Music2 } from 'lucide-react';
import Image from "next/image";

export default function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-100 via-neutral-50 to-stone-50">

            <div className="relative h-2 bg-[#5d755d]"></div>
                <div className={"w-full h-full bg-size-[auto_120px]"} style={{backgroundImage: "url(preview.png)"}}>
            <div className="relative container mx-auto px-4 py-8 md:py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-[#5d755d]/20">
                        {/* Декоративный хедер с узором */}
                        <div className="relative h-32 md:h-40 bg-[#5d755d] overflow-hidden">
                            <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
                                <path d="M0,0 Q300,120 600,60 T1200,0 L1200,120 L0,120 Z" fill="white" fillOpacity="0.9" />
                            </svg>
                        </div>

                        <div className="relative px-6 md:px-12 pb-12">
                            {/* Фото профиля */}
                            <div className="flex justify-center -mt-20 md:-mt-24 mb-6">
                                <div className="relative">
                                    <div className="absolute inset-0 rounded-full bg-[#5d755d] blur-xl opacity-30"></div>
                                    <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-black shadow-xl overflow-hidden bg-gray-100">
                                        <img
                                            src="/logo.png"
                                            alt="logo"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Имя и профессия */}
                            <div className="text-center mb-8">
                                <div className="text-4xl flex justify-center mb-3 text-gray-900">
                                    <img className={'h-20 md:h-32'} src="/title.png" alt="" />
                                </div>
                                <div className="flex items-center justify-center gap-3 mb-4">
                                    <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#5d755d]"></div>
                                    <div className="w-2 h-2 rounded-full bg-[#5d755d]"></div>
                                    <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#5d755d]"></div>
                                </div>
                                <p className="text-xl md:text-2xl text-[#5d755d]">
                                    Совмещяет современный стиль и традиции
                                </p>
                            </div>

                            {/* Описание */}
                            <div className="max-w-2xl mx-auto mb-10">
                                <div className="relative bg-stone-50 flex flex-col md:items-center rounded-2xl p-6 md:p-8 border border-[#5d755d]/20">
                                    <p className="text-gray-800 md:text-lg leading-relaxed md:text-center">
                                        Tunduk Style — это новое архитектурно-дизайнерское направление,
                                        которое соединяет:</p>
                                        <ul className="text-gray-600 md:text-base text-sm leading-relaxed md:text-center list-disc md:pl-12">
                                            <li className={"w-fit"}>национальную идентичность традиции</li>
                                            <li className={"w-fit"}>современную архитектуру</li>
                                            <li className={"w-fit"}>человеческий масштаб</li>
                                            <li className={"w-fit"}>ощущения, а не просто форму</li>
                                        </ul>
                                    <p className="text-gray-800 md:text-lg leading-relaxed md:text-center">Tunduk Style — взгляд студентов на новую архитектуру
                                        через культуру, пространство и человека.</p>

                                </div>
                            </div>

                            {/* Социальные ссылки */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                                <a
                                    href="https://example.com/shop"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative bg-white border-2 border-[#5d755d]/30 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#5d755d]"
                                >
                                    <div className="flex flex-col items-center gap-3 text-center">
                                        <div className="bg-[#5d755d]/10 p-4 rounded-full group-hover:bg-[#5d755d] transition-colors duration-300">
                                            <Instagram className="w-8 h-8 text-[#5d755d] group-hover:text-white transition-colors duration-300" />
                                        </div>
                                        <div>
                                            <div className="text-lg text-gray-900 mb-1">Instagram</div>
                                            <div className="text-sm text-gray-600">рилсы</div>
                                        </div>
                                    </div>
                                </a>
                                <a
                                    href="https://youtube.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative bg-white border-2 border-[#5d755d]/30 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#5d755d]"
                                >
                                    <div className="flex flex-col items-center gap-3 text-center">
                                        <div className="bg-[#5d755d]/10 p-4 rounded-full group-hover:bg-[#5d755d] transition-colors duration-300">
                                            <Youtube className="w-8 h-8 text-[#5d755d] group-hover:text-white transition-colors duration-300" />
                                        </div>
                                        <div>
                                            <div className="text-lg text-gray-900 mb-1">YouTube</div>
                                            <div className="text-sm text-gray-600">мое творчество</div>
                                        </div>
                                    </div>
                                </a>

                                {/* TikTok */}
                                <a
                                    href="https://tiktok.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative bg-white border-2 border-[#5d755d]/30 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#5d755d]"
                                >
                                    <div className="flex flex-col items-center gap-3 text-center">
                                        <div className="bg-[#5d755d]/10 p-4 rounded-full group-hover:bg-[#5d755d] transition-colors duration-300">
                                            <Music2 className="w-8 h-8 text-[#5d755d] group-hover:text-white transition-colors duration-300" />
                                        </div>
                                        <div>
                                            <div className="text-lg text-gray-900 mb-1">TikTok</div>
                                            <div className="text-sm text-gray-600">мастер-классы</div>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Декоративный футер */}
                    <div className="mt-8 text-center">
                        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md border border-[#5d755d]/20">
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-[#5d755d]"></div>
                                <div className="w-2 h-2 rounded-full bg-[#5d755d]/60"></div>
                                <div className="w-2 h-2 rounded-full bg-[#5d755d]"></div>
                            </div>
                            <span className="text-gray-600 text-sm">Традиции • Качество • Мастерство</span>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-[#5d755d]"></div>
                                <div className="w-2 h-2 rounded-full bg-[#5d755d]/60"></div>
                                <div className="w-2 h-2 rounded-full bg-[#5d755d]"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
                </div>
        </div>
    );
}