import Container from "../../components/Container";

const Poster = ({ dict }) => {
  return (
    <div className="  bg-[url(/en/aboutSmallBG.png)] bg-cover bg-no-repeat bg-top pt-20 h-[542px] ">
      <Container>
        <section className=" text-white flex flex-col items-center justify-center text-center pt-24 space-y-8">
          <div className=" bg-white/12 py-1 px-4 rounded-full w-max mx-auto ">
            {dict.contentPoster}
          </div>
          <h1 className="text-4xl md:text-[72px] font-semibold tracking-tight ">
            {dict.contentPoster2}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-[962px]">
            {dict.contentPoster3}
          </p>
        </section>
      </Container>
    </div>
  );
};

export default Poster;
