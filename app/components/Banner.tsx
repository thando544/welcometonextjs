export default function Banner() {
  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 bg-pink-400 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-6 md:mb-0 p-4 ">
            <h1 className="text-[3.8em] font-bold text-white mb-4">
              Experience the road <br /> like never before
            </h1>
            <p className="text-[16px] text-white mb-6">
              Aliquam adipiscing velit semper morbi. Purus non eu cursus
              porttitor <br /> tristique et gravida. Quis nunc interdum gravida
              ullamcorper
            </p>
          </div>

          <div>
            <form className="flex flex-col md:flex-col text-start items-center p-4 bg-white">
              <h1>Book a ride!</h1>
              <div>
                <select className="border border-gray-300 rounded-md p-2 w-full">
                  <option value="">Select Vehicle Type</option>
                    <option value="car">Car</option>
                    <option value="bike">Bike</option>
                    <option value="bus">Bus</option>
                </select>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
