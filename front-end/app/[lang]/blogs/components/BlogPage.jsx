'use client'
import React, { useState, useEffect } from 'react'
import Container from '../../components/Container'
import Link from 'next/link'
import Image from 'next/image'
import BlogDetails from './BlogDetails'
import Button from '../../components/Button'
import { useRouter, useSearchParams } from 'next/navigation'

const BlogPage = ({ dict, dictBlogs, pagination }) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [selectedTags, setSelectedTags] = useState([])

    // Initialize selected tags from URL params on component mount
    useEffect(() => {
        const tagsParam = searchParams.get('tags')
        if (tagsParam) {
            const tagsArray = tagsParam.split(',').filter(tag => tag.trim() !== '')
            setSelectedTags(tagsArray)
        } else {
            // Clear selected tags if no tags parameter exists
            setSelectedTags([])
        }
    }, [searchParams])
    console.log(searchParams)
    // Handle tag selection/deselection
    const handleTagToggle = (tagSlug) => {
        let updatedTags

        if (selectedTags.includes(tagSlug)) {
            // Remove tag if already selected
            updatedTags = selectedTags.filter(tag => tag !== tagSlug)
        } else {
            // Add tag if not selected
            updatedTags = [...selectedTags, tagSlug]
        }

        setSelectedTags(updatedTags)

        // Update URL with new tags
        const currentParams = new URLSearchParams(searchParams.toString())

        if (updatedTags.length > 0) {
            currentParams.set('tags', updatedTags.join(','))
        } else {
            currentParams.delete('tags')
        }

        const newUrl = `/blogs?${currentParams.toString()}`
        router.push(newUrl)
    }
    const handleLoadMore = () => {
        // Check if nextPage exists and is not empty
        if (pagination?.hasNextPage) {
            const currentParams = new URLSearchParams(searchParams.toString());
            currentParams.set('page', pagination.nextPage);
            const newUrl = `/blogs${currentParams.toString() ? `?${currentParams.toString()}` : ''}`;
            router.push(newUrl);
        }
    };
    console.log(dict)
    return (
        <div className=' bg-black/90 md:pt-40 pt-24'>
            <Container>
                <div className="grid md:grid-cols-3 grid-cols-1 md:gap-10 gap-5">
                    <div className="md:col-span-2 pb-20 md:order-1 order-2">
                        <BlogDetails dictBlogs={dictBlogs} />
                        {
                            pagination.hasNextPage && (
                                <button
                                    className="mx-auto w-max  justify-center bg-gradient-to-r from-[#003296] to-[#B27AFF] text-white flex items-center gap-2 hover:text-white cursor-pointer group font-medium px-6 py-3 rounded-full duration-300 ease-linear border-transparent hover:border hover:border-white transition hover:bg-gradient-to-r hover:from-[#262626] hover:to-[#262626]"
                                    onClick={handleLoadMore}
                                >
                                    {dict.loadMoreButton}
                                </button>
                            )

                        }
                    </div>
                    <div className="md:order-2 order-1">
                        <div className="rounded-xl bg-[#262626] p-6">
                            <h1 className='text-white md:text-[24px] text-[20px] font-semibold'>{dict.category.categoryHeading}</h1>
                            <div className="flex flex-col">
                                {dict.category.categoryArray.map((item, index) => (
                                    <div key={index} className={`flex ${index === dict.category.categoryArray.length - 1 ? 'border-b-0' : 'border-b'} items-center justify-between md:py-7 py-5 border-b-[#D9D9D94D] border-b gap-2`}>
                                        <Link href={`/blogs?category=${item.slug}`} className='text-white text-lg'>{item.label}</Link>
                                        <p className='text-white text-lg'>{item.count}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-xl bg-[#262626] p-6 mt-10">
                            <h1 className='text-white md:text-[24px] text-[20px] font-semibold'>{dict.recentPost.recentPostHeading}</h1>
                            <div className="flex flex-col">
                                {dict.recentPost.recentBlogPosts.map((item, index) => (
                                    <Link key={index} href={`/blogs/${item.slug}`} className={`flex cursor-pointer ${index === dict.recentPost.recentBlogPosts.length - 1 ? 'border-b-0' : 'border-b'} md:py-5 py-3 border-b-[#D9D9D94D] border-b gap-3`}>
                                        <div className="">
                                            <div className=" size-[56px] rounded-md overflow-hidden relative">
                                                {item.thumbnail && item.thumbnail.trim() !== "" && (
                                                    <Image
                                                        fill
                                                        src={item.thumbnail}
                                                        alt={item.title}
                                                        sizes="100%"
                                                        className="custom-img"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                        <div className='space-y-1'>
                                            <h1 className=' text-lg font-medium text-white '>{item.title}</h1>
                                            <p className=' text-[#A3A3A3] text-sm '>{item.categoryName}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-xl bg-[#262626] p-6 my-10">
                            <h1 className='text-white md:text-[24px] text-[20px] font-semibold'>{dict.popularTags.popularTagsHeading}</h1>
                            <div className="flex gap-y-4 gap-x-2 pt-8 items-center flex-wrap">
                                {dict.popularTags.populerTags.map((item, index) => {
                                    const isSelected = selectedTags.includes(item.slug)
                                    return (
                                        <button
                                            key={index}
                                            onClick={() => handleTagToggle(item.slug)}
                                            className={`border cursor-pointer rounded-full px-5 py-1.5 transition-all duration-200 ${isSelected
                                                ? 'border-[#B27AFF] bg-[#B27AFF] text-white'
                                                : 'border-[#D9D9D94D] text-white hover:border-[#B27AFF]'
                                                }`}
                                        >
                                            {item.label || item.name}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default BlogPage
