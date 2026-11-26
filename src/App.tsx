import Header from "./Header.tsx";
import Footer from "./Footer.tsx";

function App() {
  return <>
    <Header/>
    <div className="mt-[56px] mb-[64px] flex flex-row items-start">

      <div className="flex flex-col gap-6 ">
        <div className="w-81.5 h-25 rounded-lg border border-[#232627] flex flex-row items-center p-15.75">
          <img className='w-11 h-11 object-cover' src="/graduation-cap.3%201.svg" alt="icon"/>
          <h1 className="font-bold text-white text-[32px]">O‘rganish</h1>
        </div>

        <div className="w-83.5 h-full rounded-lg bg-[#1A1D1F] ">
          <div className="flex flex-row p-5 gap-44.75">
            <h4 className="text-[18px] font-medium">Filter</h4>
            <h4 className="text-[#1C92E0] font-normal text-[16px]">Tozalash</h4>
          </div>
          <div className="">
            <p className="font-medium text-[#F7F9FA99]/60 text-[12px] pt-6 pl-5">Darajani tanlang:</p>
            <div className="w-[286px] h-[54px] rounded-lg text-[#15181A] border bg-[#15181A] border-[#232627] flex flex-row items-center gap-[160px] pl-4 ml-5 mt-4">
              <h4 className="font-medium text-[#F7F9FA] text-[16px]">Barchasi</h4>
              <img className="h-6 w-6 rotate-180" src="/arrow-up.svg" alt="icon"/>
            </div>
          </div>

          <div className="">
            <p className="font-medium text-[#F7F9FA99]/60 text-[12px] pt-6 pl-5">Darajani tanlang:</p>
            <div className="w-[286px] h-[54px] rounded-lg text-[#15181A] border bg-[#15181A] border-[#232627] flex flex-row items-center gap-[160px] pl-4 ml-5 mt-4">
              <h4 className="font-medium text-[#F7F9FA] text-[16px]">Barchasi</h4>
              <img className="h-6 w-6 rotate-180" src="/arrow-up.svg" alt="icon"/>
            </div>
          </div>

          <div className="">
            <p className="font-medium text-[#F7F9FA99]/60 text-[12px] pt-6 pl-5">Darajani tanlang:</p>
            <div className="w-[286px] h-[54px] rounded-lg text-[#15181A] border bg-[#15181A] border-[#232627] flex flex-row items-center gap-[160px] pl-4 ml-5 mt-4">
              <h4 className="font-medium text-[#F7F9FA] text-[16px]">Barchasi</h4>
              <img className="h-6 w-6 rotate-180" src="/arrow-up.svg" alt="icon"/>
            </div>
          </div>

          <div className="">
            <p className="font-medium text-[#F7F9FA99]/60 text-[12px] pt-6 pl-5">Darajani tanlang:</p>
            <div className="w-[286px] h-[54px] rounded-lg text-[#15181A] border bg-[#15181A] border-[#232627] flex flex-row items-center gap-4 pl-[11px] ml-5 mb-4 mt-4">
              <img className="h-10 w-10 rotate-180" src="/star-empty.svg" alt="icon"/>
              <img className="h-10 w-10 rotate-180" src="/star-empty.svg" alt="icon"/>
              <img className="h-10 w-10 rotate-180" src="/star-empty.svg" alt="icon"/>
              <img className="h-10 w-10 rotate-180" src="/star-empty.svg" alt="icon"/>
              <img className="h-10 w-10 rotate-180" src="/star-empty.svg" alt="icon"/>
            </div>
          </div>

        </div>
      </div>
      <div>
        <div className='border border-[#232627] bg-[#15181A] w-[676px] h-[52px] rounded-lg flex flex-row items-center gap-[6px] ml-6'>
          <img className="w-6 h-6 ml-4" src="/search.svg" alt=""/>
          <input className="w-[676px] h-[52px] border-none outline-none" type="text" placeholder="Izlash"/>
        </div>
        <div className="ml-[17px] mt-6">

          <div className="w-[676px] h-[189px] rounded-lg bg-[#1A1D1F] flex flex-row">
            <div className="pl-6 pt-6 pb-6">
              <img className="w-[185px] h-[141px]" src="/Frame%2036445.png" alt="img"/>
            </div>
            <div>

            </div>
            <div className="ml-5 font-normal text-[#F7F9FA99]/60 text-[14px]">
              <h2 className="font-bold text-[20px] text-white mt-6 ">Shoxga hujum qilish</h2>
              <p>Andre Konfutsiy</p>
              <div className="mt-4">
                <p className="line-through decoration-red-500 font-normal text-[#F7F9FAA3]/64 text-[12px]">205 000.00 uzs</p>
                <h3 className="font-bold text-[16px] text-[#82CC27]">96 000.00 uzs</h3>
                <div className="flex flex-row gap-3 mb-[24px] items-center">

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/Difficulty%20level.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Boshlang‘ich</p>
                  </div>

                  <div className="w-px h-5 bg-[#3D4549]"></div>

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/icons8-student_center%201.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">5 ta bo‘lim‘ich</p>
                  </div>

                  <div className="w-px h-5 bg-[#3D4549]"></div>

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/grid%201.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Strategiya</p>
                  </div>

                  <img className="mt-auto" src="/heart-outline.svg" alt="icon"/>
                </div>

              </div>
            </div>
          </div>

          <div className="w-[676px] mt-5 h-[189px] rounded-lg bg-[#1A1D1F] flex flex-row">
            <div className="pl-6 pt-6 pb-6">
              <img className="w-[185px] h-[141px]" src="/Frame%2036445.png" alt="img"/>
            </div>
            <div>

            </div>
            <div className="ml-5 font-normal text-[#F7F9FA99]/60 text-[14px]">
              <h2 className="font-bold text-[20px] text-white mt-6 ">Shoxga hujum qilish</h2>
              <p>Andre Konfutsiy</p>
              <div className="mt-4">
                <p className="line-through decoration-red-500 font-normal text-[#F7F9FAA3]/64 text-[12px]">205 000.00 uzs</p>
                <h3 className="font-bold text-[16px] text-[#82CC27]">96 000.00 uzs</h3>
                <div className="flex flex-row gap-3 mb-[24px] items-center">

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/Difficulty%20level.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Boshlang‘ich</p>
                  </div>

                  <div className="w-px h-5 bg-[#3D4549]"></div>

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/icons8-student_center%201.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">5 ta bo‘lim‘ich</p>
                  </div>

                  <div className="w-px h-5 bg-[#3D4549]"></div>

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/grid%201.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Strategiya</p>
                  </div>

                  <img className="mt-auto" src="/heart-outline.svg" alt="icon"/>
                </div>

              </div>
            </div>
          </div>

          <div className="w-[676px] mt-5 h-[189px] rounded-lg bg-[#1A1D1F] flex flex-row">
            <div className="pl-6 pt-6 pb-6">
              <img className="w-[185px] h-[141px]" src="/Frame%2036445.png" alt="img"/>
            </div>
            <div>

            </div>
            <div className="ml-5 font-normal text-[#F7F9FA99]/60 text-[14px]">
              <h2 className="font-bold text-[20px] text-white mt-6 ">Shoxga hujum qilish</h2>
              <p>Andre Konfutsiy</p>
              <div className="mt-4">
                <p className="line-through decoration-red-500 font-normal text-[#F7F9FAA3]/64 text-[12px]">205 000.00 uzs</p>
                <h3 className="font-bold text-[16px] text-[#82CC27]">96 000.00 uzs</h3>
                <div className="flex flex-row gap-3 mb-[24px] items-center">

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/Difficulty%20level.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Boshlang‘ich</p>
                  </div>

                  <div className="w-px h-5 bg-[#3D4549]"></div>

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/icons8-student_center%201.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">5 ta bo‘lim‘ich</p>
                  </div>

                  <div className="w-px h-5 bg-[#3D4549]"></div>

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/grid%201.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Strategiya</p>
                  </div>

                  <img className="mt-auto" src="/heart-outline.svg" alt="icon"/>
                </div>

              </div>
            </div>
          </div>

          <div className="w-[676px] mt-5 h-[189px] rounded-lg bg-[#1A1D1F] flex flex-row">
            <div className="pl-6 pt-6 pb-6">
              <img className="w-[185px] h-[141px]" src="/Frame%2036445.png" alt="img"/>
            </div>
            <div>

            </div>
            <div className="ml-5 font-normal text-[#F7F9FA99]/60 text-[14px]">
              <h2 className="font-bold text-[20px] text-white mt-6 ">Shoxga hujum qilish</h2>
              <p>Andre Konfutsiy</p>
              <div className="mt-4">
                <p className="line-through decoration-red-500 font-normal text-[#F7F9FAA3]/64 text-[12px]">205 000.00 uzs</p>
                <h3 className="font-bold text-[16px] text-[#82CC27]">96 000.00 uzs</h3>
                <div className="flex flex-row gap-3 mb-[24px] items-center">

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/Difficulty%20level.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Boshlang‘ich</p>
                  </div>

                  <div className="w-px h-5 bg-[#3D4549]"></div>

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/icons8-student_center%201.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">5 ta bo‘lim‘ich</p>
                  </div>

                  <div className="w-px h-5 bg-[#3D4549]"></div>

                  <div className="flex flex-row items-center gap-0.5">
                    <img src="/grid%201.svg" alt="icon"/>
                    <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Strategiya</p>
                  </div>

                  <img className="mt-auto" src="/heart-outline.svg" alt="icon"/>
                </div>

              </div>
            </div>
          </div>

          <div className="w-[131px] h-[40px] bg-[#F7F9FA1A]/10 rounded-lg flex items-center justify-center mt-5 ml-[289px]">
            <h4 className="font-medium text-[##F7F9FA] text-[16px]">Ko'proq</h4>
          </div>

        </div>
      </div>

      <div>
        <img className="w-[326px] h-[192px] ml-6 " src="/Banners.png" alt="img"/>
        <img className="w-[326px] h-[82px] ml-6 mt-6" src="/Donation.png" alt=""/>
      </div>
    </div>
    <Footer/>
  </>
}

export default App;