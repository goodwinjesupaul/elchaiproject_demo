import Container from '../../../components/Container'
import { ArrowIconButton } from '../../../components/Icons'
import Image from 'next/image'
import React from 'react'

const Investors = ({ dict }) => {
    return (
        <div className='lg:py-20 py-12'>
            <Container>
                <div className="flex justify-between items-center lg:gap-0 gap-10 md:text-left text-center md:flex-row flex-col">
                    <div className="lg:w-[530px] w-full lg:shrink-0 flex flex-wrap items-center md:justify-start justify-center gap-5">
                        <span className='text-white lg:text-[64px] text-[40px] font-light'>{dict.title1}</span>{" "}
                        <span className=' w-[132px] h-[50px] relative flex rounded-full overflow-hidden'>
                            <Image src={dict.titleImg} alt={dict.title} fill sizes='100%' className='custom-img' />
                        </span>{" "}
                        <span className='text-[#00CEE3] lg:text-[64px] text-[40px] font-light'>{dict.title2}</span>{" "}

                    </div>
                    <div className="lg:w-[602px] w-full">
                        <div className='text-[#F2EEEE] ' dangerouslySetInnerHTML={{ __html: dict.description }} />
                    </div>
                </div>
                <div className="h-[457px] w-full relative mt-10 md:rounded-3xl rounded-xl overflow-hidden">
                    <Image
                        src={dict.posterImage}
                        alt="Investor poster"
                        fill
                        sizes="100%"
                        className="object-cover"
                    />
                    <div className="absolute top-0 right-0 lg:w-[530px] sm:w-[50vw] w-[80vw] md:h-[230px] h-[150px] bg-[#020510] lg:rounded-bl-[50px] md:rounded-bl-[40px] rounded-bl-[30px] overflow-hidden">
                        <div className="flex sm:gap-10 gap-5 items-center md:px-10 px-5 md:pt-20 pt-10 w-max mx-auto">
                            <p className='text-[#F2EEEE] lg:text-[68px] md:text-[50px] text-[30px] font-light'>{dict.topRight.value}</p>
                            <p className='text-[#CACACA] md:text-xl sm:text-lg text-base font-light break-all'>{dict.topRight.title}</p>
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 md:w-[700px] w-[80vw] md:h-[190px] h-[150px] flex justify-center items-end pb-10 bg-[#020510] lg:rounded-tr-[50px] md:rounded-tr-[40px] rounded-tr-[30px] overflow-hidden">
                        <div className="flex md:gap-10 gap-5 sm:items-center items-start  md:px-10 px-5 justify-between w-max mx-auto sm:flex-row flex-col">
                            <div className='text-[#F2EEEE] md:w-[200px] w-[150px] md:text-[32px] text-[20px] font-light flex gap-2 items-center relative'>
                                <p>
                                    {dict.bottomLeft.title}</p>
                                <div className="  "><ArrowIconButton className={"h-3"} /></div>
                            </div>
                            <div className='flex items-center md:w-[395px] w-[200px] gap-5 justify-evenly'>
                                <div className="w-[150px] h-[24px] flex relative">
                                    <Image src={dict.bottomLeft.list[0].img} alt={dict.title} fill sizes='100%' className='custom-img' />
                                </div>
                                <div className="w-[150px] h-[24px] flex relative">
                                    <Image src={dict.bottomLeft.list[1].img} alt={dict.title} fill sizes='100%' className='custom-img' />
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </Container>

        </div>
    )
}

export default Investors
