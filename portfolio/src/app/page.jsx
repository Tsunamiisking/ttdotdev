import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center mt-10">Welcome to My Portfolio</h1>
      <p className="text-center mt-4 text-lg">Explore my projects and skills.</p>
      <div className="flex justify-center mt-10">
        {/* <Image
          src="/profile.jpg"
          alt="Profile Picture"
          width={200}
          height={200}
          className="rounded-full"
        /> */}
      </div>
    </div>
  );
}
