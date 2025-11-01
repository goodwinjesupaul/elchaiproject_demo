'use client'
import { DiscordIcon, FacebookIcon, TwitterIcon } from '../../../components/Icons'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const BlogDetailsPage = ({ dict }) => {
    return (
        <div className=' md:pt-40 pt-24  bg-black/95'>
            <div className="max-w-[970px] w-full px-5 mx-auto">
                <h1 className=' md:text-[36px] text-[30px] font-semibold text-white text-center '>
                    {dict.title}
                </h1>
                <div className="flex w-max mx-auto gap-2 items-center text-white">
                    <div className="rounded-full relative overflow-hidden size-[40px]">
                        {
                            (dict.imageUrl && dict.imageUrl.trim() !== "") ? (
                                <Image src={dict.imageUrl} alt={dict.title} fill className='custom-img' sizes='100%' />
                            ) : (
                                <Image src={"/en/blogIcon.svg"} alt={dict.title} fill className='custom-img' sizes='100%' />
                            )
                        }

                    </div>
                    <span className='text-[#A3A3A3]'>by</span>
                    <p className=''> {dict.author.name}</p>{" | "}
                    <p className='text-[#A3A3A3]'>{dict.published_at}</p>
                </div>
                <div className="mt-7 md:rounded-3xl rounded-xl overflow-hidden relative ">
                    {
                        dict.thumbnail && dict.thumbnail.trim() !== "" &&
                        <Image src={dict.thumbnail} alt={dict.title} fill className='custom-img' sizes='100%' />
                    }
                </div>
                <div className="text-white pt-10">
                    <div dangerouslySetInnerHTML={{ __html: dict.content }} />
                </div>
                <div className="flex justify-between items-center flex-wrap w-full py-10">
                    <div className="flex gap-2 items-center text-white">
                        <span className='text-white text-lg font-medium'>Share: </span>
                        <div className="flex gap-2">
                            {/* share on discord  */}
                            <Link
                                href={`https://discord.com/channels/@me?text=${encodeURIComponent(dict.title)}%20${encodeURIComponent(window.location.href)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <DiscordIcon className='size-4' />
                            </Link>
                            <Link
                                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(dict.title)}&url=${encodeURIComponent(window.location.href)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <TwitterIcon className='size-4' />
                            </Link>
                            <Link
                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FacebookIcon className='size-4' />
                            </Link>
                        </div>
                    </div>
                    <div className="flex gap-2 items-center text-white">
                        <span className='text-white text-lg font-medium'>Tags: </span>
                        <div className="flex gap-2">
                            {
                                dict.tags.map((tag, index) => (
                                    <Link href={`/blogs/${tag.slug}`} key={index}>{tag.label}</Link>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default BlogDetailsPage
