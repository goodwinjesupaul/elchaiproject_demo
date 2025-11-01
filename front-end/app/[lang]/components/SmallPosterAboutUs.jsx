import Container from "./Container";

const SmallPoster = ({ dict }) => {
  const isVideoBg = typeof dict?.backgroundImage === 'string' && /\.(mp4|webm|ogg)$/i.test(dict.backgroundImage);
  const bgStyle = {
    backgroundImage: dict?.backgroundImage && !isVideoBg
      ? `url(${dict.backgroundImage})`
      : 'url(/en/aboutUs.png)',
    backgroundSize: 'cover',
    backgroundPosition: 'top'
  };
  return (
    <div className="bg-cover bg-no-repeat bg-top lg:py-20 py-12 relative" style={bgStyle}>
      {isVideoBg && (
        <video
          autoPlay
          muted
          loop
          playsInline
          src={dict.backgroundImage}
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
      <Container>
        <section className=" relative z-10 text-white flex flex-col items-center justify-center text-center pt-24 md:space-y-8 space-y-5">
          <div className=" bg-white/12 py-1 px-4 rounded-full w-max mx-auto ">
            {dict.contentPoster}
          </div>
          <h1 className="xl:text-[72px] md:text-[55px] text-[40px] font-semibold tracking-tight ">
            {dict.contentPoster2}
          </h1>
          <div
            className="text-lg md:text-xl text-gray-300 max-w-[962px]"
            dangerouslySetInnerHTML={{ __html: dict.contentPoster3 }}
          />
        </section>
      </Container>
    </div>
  );
};

export default SmallPoster;
