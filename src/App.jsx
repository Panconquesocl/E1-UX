import './App.css'
import { useRef } from "react";
import { utils, writeFileXLSX } from "xlsx";

function App() {
    const tableRef = useRef(null);
    const data = [
        { fecha: '2023-01-01', monto: '10000', descripcion: 'Compra en tienda' },
        { fecha: '2023-01-15', monto: '5000', descripcion: 'Pago de servicio' },
        { fecha: '2023-01-20', monto: '10000', descripcion: 'Transferencia recibida' },
    ];
    const total = data.reduce((sum, currentItem) => {
        return sum + parseFloat(currentItem.monto);
    }, 0);

return(
    
    <>  
        <nav className=" sticky top-0 z-50 pt-4 pb-4 bg-white shadow-lg text-black">
            <div className="flex justify-between flex-row">

                <a className="btn ml-4">Hormiga</a>
                <div className="flex flex-row gap-4">
                    <ul className="inline-flex flex-row gap-4" >
                        <li><a className="btn ">Sobre Hormiga</a></li>
                        <li><a className="btn">Precios</a></li>
                    </ul>
                    <div className="h-6 w-px bg-gray-300"></div>
                    <ul className="inline-flex flex-row gap-4 mr-4" >
                        <li><a className="btn ">Iniciar Sesion</a></li>
                        <li><a className="btn">Registrarse</a></li>
                    </ul>
                </div>

            </div>
        </nav>
        <main className="flex flex-col gap-4 justify-center items-center">
            {/* <h1 className="text-3xl font-bold">
                Hormiga
            </h1> */}
            <section className="flex justify-center mt-20 shadow-lg rounded-3sxl bg-white" >
                <div className="pl-20 pr-20 pb-20 pt-20 text-black flex flex-col gap-4" >
                    <p className="text-black text-center">Estado de Cuenta</p>
                    <h1 className="text-black text-6xl">{total.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}</h1>
                    <div className="flex flex-row gap-4 justify-center bg">
                        
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-15 hover:stroke-green-500 transition-colors duration-300 cursor-pointer">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>

                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-15 hover:stroke-red-500 transition-colors duration-300 cursor-pointer">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                    </div>


                </div>
            </section>
            <section>
                <h3>SheetJS Table</h3>
                <table ref={tableRef}>
                    <thead>
                        <tr className='bg-gray-400 text-black font-bold'>
                            <th className='border'>Fecha</th>
                            <th className='border'>Monto</th>
                            <th className='border'>Descripcion</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, index)=> (
                            <tr key={index} className='hover:bg-gray-200 odd:bg-gray-200 even:bg-gray-50 [&>*]:pr-4 [&>*]:pl-4 last:border-b'>
                                <td className='border-l border-r'>{row.fecha}</td>
                                <td className='border-l border-r'>{parseFloat(row.monto).toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}</td>
                                <td className='border-l border-r'>{row.descripcion}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>

                <button className='bg-transparent border border-black rounded mt-2 p-2 hover:bg-gray-300 cursor-pointer ' onClick={() => {
                // generate workbook from table element
                const wb = utils.table_to_book(tableRef.current);
                // write to XLSX
                writeFileXLSX(wb, "SheetJSReactExport.xlsx");
                }}>
                Exportar XLSX
                </button>

            </section>

        </main>
        


        
    </>
)

}
export default App