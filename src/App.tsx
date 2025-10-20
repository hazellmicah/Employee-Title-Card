function App() {
  return (
    // top part of the code
    <div className="flex flex-col justify-center items-center h-screen w-screen gap-10">
      <div className="w-[400px]">
        <div className="bg-cyan-600 text-white p-5 outline outline-cyan-700 rounded-t-lg">
          <h1 className="text-lg text-cyan-100">
            Manages digital marketing campaigns and social media strategy. Highly skilled in SEO and content creation.
          </h1>
        </div>
        <div className="bg-stone-200 text-center p-4 outline outline-stone-400 rounded-b-lg">
          <h2 className="text-2xl text-cyan-700">Maria Rodriguez</h2>
          <h3 className="text-stone-400">Marketing Manager</h3>
        </div>
      </div>

      {/* Middle part of the code */}
      <div className="w-[800px] flex">
        <div className="flex justify-between mb-4 rounded-r-full">
          <div className="p-2 bg-blue-500 w-80 rounded-l-xl outline outline-blue-500">
            <h1 className="text-4xl text-white p-5 w-100">Theodore Carter Junior</h1>
            <h2 className="text-xl text-gray-400 pl-4">Customer Service</h2>
            <h3 className="text-xl text-gray-400 pl-4 mb-3">Representative</h3>
          </div>
          <div className="flex items-center justify-center w-full rounded-r-full outline outline-gray-500">
            <h1 className="text-stone-950 text-xl text-justify text-center pl-5">
              Handles customer inquiries and provides technical support. Known for excellent communication and problem-solving skills.
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
