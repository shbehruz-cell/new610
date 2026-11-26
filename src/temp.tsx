import axios, {create} from "axios";
import {useEffect, useState} from "react";
import CourseItem from "./CourseItem.tsx";
export const axiosClient = create({baseURL:'http://10.10.1.221:8888'})

export interface PageResult<T> {
  totalCount: number
  totalPages: number
  previousPage: number | null
  currentPage: number;
  nextPage: number | null
  data: T[]
}

export interface ICourseItem {
  id: number
  title: string
  price: number
  image: string
  newPrice: number | null
  sectionsCount: number
  rating: number | null
  author: {id: number, fullName: string}
  difficulty: {id: number,title: string, icon: string}
  language: {id: number, title: string, code: string}
  category: {id: number, title: string}
}

function App() {

  const [page,setPage] = useState(1)
  const [size,setsize] = useState(2)
  const [search,setSearch] = useState('')

  const [data, setData] = useState<PageResult<ICourseItem>>({
    currentPage: 1,
    data: [],
    nextPage: null,
    previousPage: null,
    totalCount: 0,
    totalPages: 0})
  async function  getAllCourses(){
    const params = new URLSearchParams({page: String(page),size: String(size)})
    if(search){
      params.set('search', search)
    }
    const response = await axiosClient.get<PageResult<ICourseItem>>(`/public/courses?` + params.toString())
    setData(response.data)
  }

  useEffect(()=> {
    getAllCourses()
  },[page,size,search])
  return <>
    <div className="flex flex-row gap-4">
      <input type="number" value={page} min={1} max={data.totalPages} onChange={(event) => setPage(Number(event.target.value))}/>
      <input type="number" value={size} min={1} max={50} onChange={(event) => setsize(Number(event.target.value))}/>
      <input type="text" value={search} onChange={(event) => setSearch(event.target.value)}/>
    </div>
    {data.data.map(x=> <CourseItem key={x.id} course={x}/> )}
  </>
}

export default App;