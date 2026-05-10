import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { useEffect, useState } from "react";
import "./table.css";

function Tablefrom() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("customerData"));
    setData(savedData);
  }, []);

  const handlePDF1 = () => {
    const input = document.getElementById("bill-pdf");

    if (!input) {
      alert("PDF content not found");
      return;
    }

    html2canvas(input, {
      scale: 1,
      useCORS: true,
      allowTaint: true,
      width:1540,
      height:1850,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("Electricity_Bill.pdf");
    });
  };

  if (!data) {
    return <h3>No Customer Data Found</h3>;
  }

  return (
    <div>


      <div id="bill-pdf">

        <table className="tbl1">


          <tr>
            <td rowSpan={2} className="img1"> <img className="img1" src="https://tse3.mm.bing.net/th/id/OIP.AJzr8Oc2afqw5W4CKiQgjgHaHa?pid=ImgDet&w=184&h=184&c=7&dpr=1.3&o=7&rm=3" alt="" /></td>
            <td colSpan={9} style={{ textAlign: 'center' }}>Dakshin Gujarat vij Company Limited <br />

              Reg office :   Urja sadan,Nana Varachha Road,Kapodara ,SURAT-395 006

              <br />
              CIN : U40102GJ2003SG042909  CIN :   &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; GST: U40102GJ2003SG042909 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Website: www.dgvcl.com
              {/* CIN : U40102GJ2003SG042909    <gap> CIN : U40102GJ2003SG042909</gap>   CIN : U40102GJ2003SG042909    website:www.dgvcl.com  */}

            </td>

          </tr>



          <tr>

            <td colSpan={7} style={{ textAlign: 'center' }}>Electricity Consumption Bill</td>
            <td colSpan={4} style={{ textAlign: 'center' }}>Helpline No :  </td>
          </tr>

          <tr>
            <td rowSpan={8} colSpan={6}>{data.name}
              <h2> Name : {data.name} </h2>
              <h2> Address :   {data.address}</h2>
              <h2> city : {data.city} </h2>
              <h2>Census data {data.number}</h2>
              <h2>Feeder code/name : {data.number}/{data.name}</h2>

            </td>
            <td>Subdition Name :</td>
            <td>{data.subdition}</td>
            <td rowSpan={8} colSpan={2} className="img2" >10800-233-3003/19123<br />
              <img src="https://th.bing.com/th/id/OSK.46be346dea1ccbccf7dac63e7caba1f6?w=80&h=80&c=7&o=6&dpr=1.3&pid=SANGAM" alt="" width={"200px"} height={'150px'} />
            </td>
          </tr>
          <tr >

            <td >Mobile Number : </td>
            <td>{data.mobileNumber}</td>

          </tr>
          <tr>
            <td>Route code :</td>
            <td>{data.routecoder}</td>

          </tr>
          <tr>
            <td>Bill Month : </td>
            <td>{data.billmonth}</td>

          </tr>
          <tr>
            <td>Bill Data : </td>
            <td>{data.billdata}</td>

          </tr>
          <tr>
            <td>Due Data :</td>
            <td>{data.duedata}</td>

          </tr>
          <tr>
            <td colSpan={2} style={{ textAlign: 'center' }}>Duration of Meter Reading</td>
          </tr>
          <tr>
            <td colSpan={5}>
              From data {data.fromdata} to Data {data.todata}
            </td>
          </tr>


          <tr>
            <td colSpan={2}>Consumer No</td>
            <td>{data.consumerno}</td>
            <td colSpan={2}>Bill No</td>
            <td>   </td>
            <td> ind.Type</td>
            <td>security Deposit</td>
            <td>seasonal indicator</td>
            <td>Day</td>
          </tr>
          <tr>
            <td colSpan={2}>Meter No </td>
            <td>DSMSSU0566328</td>
            <td colSpan={2}>Tatiff</td>
            <td>NRGP</td>
            <td></td>
            <td>1344</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td >phase</td>
            <td>MF</td>
            <td>Meter Status</td>
            <td>Max Demand</td>
            <td>feeder code</td>
            <td>Meter Rent Code</td>
            <td>HP/KW</td>
            <td>Lock ind</td>
            <td colSpan={2} >Lock Days</td>
          </tr>
          <tr>
            <td >S</td>
            <td >1</td>
            <td></td>
            <td>1.3  </td>
            <td>9</td>
            <td>S</td>
            <td>1</td>
            <td></td>
            <td colSpan={2}></td>
          </tr>
          <tr>
            <td colSpan={2}></td>
            <td>Unit</td>
            <td>Reactive Unit</td>
            <td>Peak Unit</td>
            <td>off peak Unit</td>
            <td>Sr.No</td>
            <td>Bill details</td>
            <td colSpan={2}>Rs/Ps</td>
          </tr>
          <tr>
            <td colSpan={2}>Current reading</td>
            <td>100</td>
            <td>0</td>
            <td></td>
            <td>0</td>
            <td>1.</td>
            <td>Fixed Charge</td>
            <td colSpan={2}>{data.fixed}</td>
          </tr>
          <tr>
            <td colSpan={2}>Past Reading</td>
            <td>15</td>
            <td>0</td>
            <td></td>
            <td>0</td>
            <td>2</td>
            <td>Energy Charge</td>
            <td colSpan={2}>{data.elementduty}</td>
          </tr>
          <tr>
            <td colSpan={2}>Consumption</td>
            <td>85</td>
            <td>0</td>
            <td></td>
            <td>0</td>
            <td>3</td>
            <td>minimum charge</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td colSpan={2}>Bi-Directional meter</td>
            <td>import</td>
            <td>Export</td>
            <td>import-TOD</td>
            <td>Export-TOD</td>
            <td>4</td>
            <td>Reactive charge</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td colSpan={2}>Current Reading</td>
            <td>0</td>
            <td>0</td>
            <td></td>
            <td></td>
            <td>5</td>
            <td>TOU Charge</td>
            <td colSpan={2}></td>
          </tr>
          <tr>
            <td colSpan={2}>Past Reading</td>
            <td>0</td>
            <td>0</td>
            <td></td>
            <td></td>
            <td>6</td>
            <td>Fuel Charge@2.3</td>
            <td colSpan={2}>{data.fuelcharge}</td>
          </tr>
          <tr>
            <td colSpan={2}>Consumption</td>
            <td>0</td>
            <td>0</td>
            <td></td>
            <td></td>
            <td>7</td>
            <td>Electricity Duty @20</td>
            <td colSpan={2}>{data.elementduty}</td>
          </tr>
          <tr>
            <td colSpan={2}></td>
            <td>Night Unit</td>
            <td>solar Gen Units</td>
            <td></td>
            <td></td>
            <td>8</td>
            <td>meter Rent</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td colSpan={2}>Current reading</td>
            <td>0</td>
            <td></td>
            <td colSpan={2} style={{ textAlign: 'center' }}>maxDemand</td>
            <td>9</td>
            <td>Fuse misc charge</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td colSpan={2}>Past Reading</td>
            <td>0</td>
            <td>0</td>
            <td>off peak max dem</td>
            <td>0</td>
            <td>10</td>
            <td>DPC</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td colSpan={2}>Consumption</td>
            <td></td>
            <td></td>
            <td>Night Max Dem</td>
            <td>0</td>
            <td>11</td>
            <td>Tot Amt(1 to 10)</td>
            <td colSpan={3}>{data.totamt}</td>
          </tr>
          <tr>
            <td colSpan={2}>Ujala</td>
            <td>Installment</td>
            <td>Amout</td>
            <td>temporay End Data</td>
            <td>0</td>
            <td>12</td>
            <td>Provisional Bill</td>
            <td colSpan={3}>0.00</td>
          </tr>
          <tr>
            <td colSpan={2}>Buld</td>
            <td></td>
            <td></td>
            <td>ED Exemption Data</td>
            <td>0</td>
            <td>13</td>
            <td>Discount/Rebate</td>
            <td colSpan={3}>0</td>
          </tr>
          <tr>
            <td colSpan={2}>Tube Light</td>
            <td></td>
            <td></td>
            <td>Recoverable Deposit</td>
            <td></td>
            <td>14</td>
            <td>Total Amount</td>
            <td colSpan={3}>{data.totalamout}</td>
          </tr>


          <tr>
            <td colSpan={2}>Fan</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td rowSpan={2}>15</td>
            <td rowSpan={2}>Arrears AS On (01-10-2025) </td>
            <td colSpan={3} rowSpan={2}>{data.arrears}</td>
          </tr>

          <tr>
            <td colSpan={2}>Total</td>
            <td></td>
            <td></td>
            <td>Solar Scheme</td>
            <td></td>

          </tr>
          <tr>
            <td colSpan={2}>Total Consumption</td>
            <td>85</td>
            <td colSpan={2}>Toatal Company Charge</td>
            <td>640.24</td>
            <td>16</td>
            <td>solar purchase Rate @</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td colSpan={2}>Average</td>
            <td>30</td>
            <td colSpan={2}>Advance interest Date</td>
            <td>0</td>
            <td>17</td>
            <td>Solar Banking Charge</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td colSpan={2}>Advance interest</td>
            <td>0.00</td>
            <td colSpan={2}>Advance interest data</td>
            <td></td>
            <td>18</td>
            <td>Total Amt</td>
            <td colSpan={2}>{data.totalamt}</td>

          </tr>

          <tr>
            <td colSpan={6} rowSpan={8}> <img style={{ textAlign: 'center' }} src="https://www.bing.com/th/id/OIP.yrS4ct85KMvZWUt5CneUAAHaEJ?w=293&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2" alt="" width={"710px"} height={'400px'} /></td>

            <td>19</td>
            <td>Govt.Relies</td>
            <td colSpan={2}>0.00</td>


          </tr>
          <tr>
            <td>20</td>
            <td>Total Amt</td>
            <td colSpan={2}>{data.totalamt}</td>
          </tr>
          <tr>
            <td>21</td>
            <td>Total Payment</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td>22</td>
            <td>Adjustment </td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td>23</td>
            <td>TariffPPPA ajustment</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td>24</td>
            <td>Total Bill Amt()</td>
            <td colSpan={2}>{data.totalbill}</td>
          </tr>
          <tr>
            <td colSpan={2}>Theft Arrears</td>
            <td colSpan={2}>Litigation Arrears</td>
          </tr>
          <tr>
            <td colSpan={2}>0.00</td>
            <td colSpan={2}>0.00</td>
          </tr>
          <tr>
            <td colSpan={6} style={{ textAlign: 'center' }}>Details of Last Three Bills</td>
            <td colSpan={4} rowSpan={4}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </td>
          </tr>
          <tr>
            <td colSpan={2}>Month</td>
            <td>{data.month}</td>
            <td colSpan={2}>July</td>
            <td colSpan={1}>September</td>

          </tr>
          <tr>
            <td colSpan={2}>Unit</td>
            <td>{data.unit}</td>
            <td colSpan={2}>51</td>
            <td colSpan={1}>31</td>
          </tr>
          <tr>
            <td colSpan={2}>Amount</td>
            <td>{data.amount}</td>
            <td colSpan={2}>536.14</td>
            <td colSpan={1}>375</td>
          </tr>
          <tr>
            <td colSpan={10} style={{ textAlign: 'center' }}>this is system generated statement so no Signnature is required. for furthe details please contact out nearest subdivision</td>
          </tr>

          <tr>
            <td colSpan={10}>
               <button
        onClick={handlePDF1} className="btn"
       
      >
        Download PDF
      </button>
            </td>
          </tr>



        </table>
        



      </div>



     

    </div>
  );
}

export default Tablefrom;




