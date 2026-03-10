import Image from "next/image";
// top navigation bar
// body wrapper


export const Timeline: React.FC = () => {
  return (
    <main id="timeline" className="bg-white w-screen h-screen">
      
      {/* navbar */}
      <section className="flex justify-between items-center bg-red-500 px-60 w-full h-10">
        <Image src="file.svg" alt="Arc Influx Logo" width={20} height={20} />
        <div className="flex gap-4">
          <button className="text-white">Home</button>
          <button className="text-white">About</button>
          <button className="text-white">Contact</button>
        </div>
      </section>
    </main>
  );
}