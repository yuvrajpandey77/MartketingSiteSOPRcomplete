import React from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from './ui/AnimatedButton';
import CrewAboutus from './ui/CrewAboutus';

const CrewImages = () => {
    const navigate = useNavigate();
    return (
        <section className=" rounded-3xl relative mx-auto overflow-hidden">
            <div className="">
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 lg:gap-0 items-center">
                    {/* Content Section */}
                    <div className="animate-slideInRight">
                        <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black mb-0 mt-5 lg:pb-8 p-10 leading-tight">
                            <span className="silver-gradient-text text-nowrap">Meet </span><br />
                            <span className="text-orange-gradient text-nowrap">The Crew </span><br />
                        </h2>
                    </div>
                    {/*so bro this is the image section*/}
                    <div className="relative h-[400px] sm:h-[500px] lg:h-full lg:w-screen overflow-hidden animate-slideInLeft px-4 sm:px-6 lg:px-0 ">
                        <div className="p-5">
                            <div className="flex gap-2 sm:gap-3 lg:gap-28">
                                <div className="flex flex-col gap-4 sm:gap-6">
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                </div>
                                <div className='flex flex-col gap-4 sm:gap-6 '>
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                </div>
                                <div className='flex flex-col gap-4 sm:gap-6 '>
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                    <CrewAboutus img='testingimage.webp' name='Miss Ruchika' role='Head of staff' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CrewImages;
