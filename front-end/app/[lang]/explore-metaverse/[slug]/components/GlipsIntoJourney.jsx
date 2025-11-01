import Container from '../../../components/Container'
import Image from 'next/image'
import { GradientLine } from '../../../components/Icons'

const GlipsIntoJourney = ({ dict }) => {
    return (
        <div className=' xl:py-20 py-12'>
            <Container>
                <div className=" grid lg:grid-cols-2 grid-cols-1 xl:gap-16 gap-5 items-center">
                    <div className="md:rounded-3xl rounded-xl overflow-hidden relative">
                        {dict.img && dict.img.trim() !== "" && (
                            <Image
                                fill
                                src={dict.img}
                                alt={dict.title}
                                sizes="100%"
                                className="custom-img"
                            />
                        )}
                    </div>
                    <div className="space-y-5">
                        <div className="flex gap-5 items-center">
                            <GradientLine className='shrink-0' />
                            <div className="">
                                <span className='text-white md:text-[48px] text-[40px] font-light'>{dict.title1}</span>{" "}
                                <span className='text-[#00CEE3] md:text-[48px] text-[40px] font-light'>{dict.title2}</span>{" "}
                                <span className='text-white md:text-[48px] text-[40px] font-light'>{dict.title3}</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-5">
                            {dict.journeryList.map((item, index) => (
                                <div key={index} className="flex gap-5 items-center bg-[#4774BF1A] border border-[#4774BF] rounded-2xl lg:px-8 px-5 py-3 ">
                                    <span className='text-white bg-[#7040AA] rounded-lg py-1.5 px-4 font-semibold text-xl '>{item.id}</span>
                                    <span className='text-[#F2EEEE] text-xl '>{item.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>

        </div>
    )
}

export default GlipsIntoJourney
