import React from 'react'
import Image from 'next/image'
import { BlogDateIcon, BlogPersonIcon } from '../../components/Icons'
import Button from '../../components/Button'
import Link from 'next/link'

const BlogDetails = React.memo(({ dictBlogs }) => {
    console.log(dictBlogs)
    return (
        <div className=' space-y-10 pb-10'>
            {dictBlogs.blogPosts && dictBlogs.blogPosts.length > 0 ?
                dictBlogs.blogPosts.map((item, index) => (
                    <Link key={index} href={`/blogs/${item.slug}`} className="rounded-2xl block cursor-pointer bg-[#262626] p-6 space-y-3">
                        <div className="md:rounded-3xl rounded-xl overflow-hidden relative">{
                            item.thumbnail && item.thumbnail.trim() !== "" && (
                                <Image src={item.thumbnail} alt={item.title} fill className='custom-img' sizes="100%" />
                            )
                        }
                        </div>
                        <div className="flex justify-between gap-5 flex-wrap items-center">
                            <h1 className='text-white md:text-[30px] text-[20px] font-bold'>{item.title}</h1>
                            {
                                item?.buttonText && item?.buttonText.trim() !== "" && (
                                    <Button varients={"colorFull"}>{item.buttonText}</Button>
                                )
                            }
                        </div>
                        <div className=' text-white' dangerouslySetInnerHTML={{ __html: item.short_description }} />
                        <div className="flex md:gap-10 gap-5 items-center">
                            <div className="flex gap-2 shrink-0 items-center">
                                <span><BlogPersonIcon className="size-5" /></span>
                                <span className=' text-lg text-[#A3A3A3] '>{item.author.name}</span>
                            </div>
                            <div className="flex gap-2 shrink-0 items-center">
                                <span><BlogDateIcon className="size-5" /></span>
                                <span className=' text-lg text-[#A3A3A3] '>{item.published_at}</span>
                            </div>
                        </div>
                    </Link>
                ))
                :
                <div className='text-white text-center text-2xl font-bold'>No blogs found</div>
            }

        </div>
    )
})

export default BlogDetails
