import { useState } from "react";
import { data, useNavigate } from "react-router-dom";

function Lightfrom() {
    const navigate = useNavigate();

    const [input, setInput] = useState({
        name: "",
        address: "",
        subdition: "",
        city: "",
        number: "",
        mobileNumber: "",
        feedercode: "",
        routecoder: "",
        billmonth: "",
        billdata: "",
        duedata: "",
        fromdata: "",
        todata: "",
        consumerno: "",

        fixed:"",
        energycharge:"",
        fuelcharge:"",
        elementduty:"",
        totamt:"",
        totalamout:"",      
        arrears:"",
        totalamt:"",
        totalbill:"",

        month:"",
        unit:"",
        amount:"",

    });

    const [errors, setErrors] = useState({});

    const getdata = (e) => {
        const { name, value } = e.target;
        setInput({ ...input, [name]: value });
    };

    const validate = () => {
        let newErrors = {};

        if (!input.name.trim()) newErrors.name = "Name is required";
        if (!input.address.trim()) newErrors.address = "Address is required";
        if (!input.subdition.trim()) newErrors.subdition = "Enter your Subdition"
        if (!input.city.trim()) newErrors.city = "City is required";
        if (!input.city.trim()) newErrors.feedercode = "enter feedercode "
        if (!input.city.trim()) newErrors.routecode = "enter feedrcode"
        if (!input.routecoder.trim()) newErrors.routecoder = "Enter routecoder"
        if (!input.billmonth.trim()) newErrors.billmonth = "Enter the your bill month"
        if (!input.billdata.trim()) newErrors.billdata = "Enter the your bill month"
        if (!input.duedata.trim()) newErrors.duedata = "Enter the your duedata "
        if (!input.fromdata.trim()) newErrors.fromdata = "Enter the your from data "
        if (!input.todata.trim()) newErrors.todata = "Enter the to data"
        if (!input.consumerno.trim()) newErrors.consumerno = "enter the to consumerno"
        if(!input.fixed.trim()) newErrors.fixed = "Enter the to fixed charge"
        if(!input.energycharge.trim()) newErrors.energycharge = "Enter the to energycharge "
        if(!input.fuelcharge.trim()) newErrors.fuelcharge = 'Enter the to to fuelcharge'
        if(!input.elementduty.trim()) newErrors.elementduty = "Enter the to elementduty"
        if(!input.totamt.trim()) newErrors.totamt = "Enter the to totamt"
        if(!input.totalamout.trim()) newErrors.totalamout = "Enter the to totalamout"
        if(!input.arrears.trim()) newErrors.arrears = "Enter the to arrears as on "
        if(!input.totalamt.trim()) newErrors.totalamt = "Enter the to totalamt"
        if(!input.totalbill.trim()) newErrors.totalbill = "Enter the to totalbill"

        if(!input.month.trim()) newErrors.month = "Enter the  to month "
        if(!input.unit.trim()) newErrors.unit = "Enter the to unit"
        if(!input.amount.trim()) newErrors.amount ="Enter the to amount"

        if (!input.number.trim()) {
            newErrors.number = "Census code is required";
        } else if (!/^\d+$/.test(input.number)) {
            newErrors.number = "Census code must be numeric";
        }


        if (!input.mobileNumber.trim()) {
            newErrors.mobileNumber = "Mobile number is required";
        } else if (!/^\d{10}$/.test(input.mobileNumber)) {
            newErrors.mobileNumber = "Mobile number must be 10 digits";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        localStorage.setItem("customerData", JSON.stringify(input));
        navigate("/table");
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Customer Information Form</h2>

            <form onSubmit={handleSubmit}>
                <table border={2}>
                    <h1>Customer Information Form</h1>
                    <input name="name" placeholder="Name : " value={input.name ?? ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.name}</p>

                    <input
                        name="address"
                        placeholder="Address : "
                        value={input.address ?? ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.address}</p>



                    <input
                        name="city"
                        placeholder="City : "
                        value={input.city ?? ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.city}</p>

                    <input
                        name="number"
                        placeholder="Census Code : "
                        value={input.number ?? ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.number}</p>

                    <input
                        name="feedercode"
                        placeholder="feeder code/name : "
                        value={input.feedercode ?? ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.feedercode}</p>


                    <input
                        name="subdition"
                        placeholder="Subdition name : "
                        value={input.subdition ?? ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.subdition}</p>

                    <input
                        name="mobileNumber"
                        placeholder="Mobile Number : "
                        value={input.mobileNumber ?? ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.mobileNumber}</p>

                    <input
                        type="text"
                        name="routecoder"
                        placeholder="Route Code"
                        value={input.routecoder || ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.routecoder}</p>

                    <input
                        type="text"
                        name="billmonth"
                        placeholder="Bill Month"
                        value={input.billmonth || ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.billmonth}</p>

                    <input
                        type="text"
                        name="billdata"
                        placeholder="Bill Date"
                        value={input.billdata || ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.billdata}</p>

                    <input
                        type="text"
                        name="duedata"
                        placeholder="Due Date"
                        value={input.duedata || ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.duedata}</p>


                </table>
                <table border={1}>
                    <h1>
                        Duration of meter Reading
                    </h1>
                    <label>From Data : </label>
                    <input
                        type="text"
                        name="fromdata"
                        placeholder="enter from data :"
                        value={input.fromdata
                            || ""}
                        onChange={getdata} />

                    <p style={{ color: "red" }}>{errors.fromdata}</p>
                    <label>To data : </label>
                    <input
                        type="data"
                        name="todata"
                        placeholder="enter TO Data :"
                        value={input.todata || ""}
                        onChange={getdata} />

                    <p style={{ color: "red" }}>{errors.todata}</p>


                    <label>Consumer No:</label>
                    <input
                        type="text"
                        name="consumerno"
                        placeholder="Enter the Consumer No "
                        value={input.consumerno || ""}
                        onChange={getdata}
                    />
                    <p style={{ color: "red" }}>{errors.consumerno}</p>

                </table>
                <table border={2}>
                    <h1>Bill Detail</h1>
                    <tr>
                        <label>Fixed charge : </label>
                        <input 
                        type="number"
                        name="fixed"
                        value={input.fixed || ""}
                        onChange={getdata}
                        />
                        <p style={{ color: "red" }}>{errors.fixed}</p>

                         <label>Energy charge : </label>
                        <input 
                        type="number"
                        name="energycharge"
                        value={input.energycharge || ""}
                        onChange={getdata}
                        />
                        <p style={{ color: "red" }}>{errors.energycharge}</p>

                         <label>fuelcharge @2.3 : </label>
                        <input 
                        type="number"
                        name="fuelcharge"
                        value={input.fuelcharge || ""}
                        onChange={getdata}
                        />
                        <p style={{ color: "red" }}>{errors.fuelcharge}</p>


                         <label>elementduty : </label>
                        <input 
                        type="number"
                        name="elementduty"
                        value={input.elementduty || ""}
                        onChange={getdata}
                        />
                        <p style={{ color: "red" }}>{errors.elementduty}</p> 

                        <label>totamt : </label>
                        <input
                        type="number"
                        name ="totamt"
                        value={input.totamt || ""}
                        onChange={getdata}
                        />   
                        <p style={{ color: "red" }}>{errors.totamt}</p> 

                         <label>totalamout: </label>
                        <input
                        type="number"
                        name ="totalamout"
                        value={input.totalamout || ""}
                        onChange={getdata}
                        />   
                        <p style={{ color: "red" }}>{errors.totalamout}</p> 

                         <label>arrears : </label>
                        <input
                        type="number"
                        name ="arrears"
                        value={input.arrears || ""}
                        onChange={getdata}
                        />   
                        <p style={{ color: "red" }}>{errors.arrears}</p> 

                           <label>totalamt : </label>
                        <input
                        type="number"
                        name ="totalamt"
                        value={input.totalamt || ""}
                        onChange={getdata}
                        />   
                        <p style={{ color: "red" }}>{errors.totalamt}</p> 

                           <label>totalbill : </label>
                        <input
                        type="number"
                        name ="totalbill"
                        value={input.totalbill || ""}
                        onChange={getdata}
                        />   
                        <p style={{ color: "red" }}>{errors.totalbill}</p> 

                     </tr>
                </table>
                <table border={2}>
                    <h1>Detail of last three bills</h1>

                    <label>Month</label>
                    <input 
                    type="name"
                    name="month"
                    value={input.month || ""}
                    onChange={getdata}

                    />
                    <p style={{ color: "red" }}>{errors.month}</p> 

                    <label>Unit : </label>
                    <input 
                    type="name"
                    name="unit"
                    value={input.unit || ""}
                    onChange={getdata}

                    />
                    <p style={{ color: "red" }}>{errors.unit}</p> 

                    <label>amount</label>
                    <input 
                    type="name"
                    name="amount"
                    value={input.amount || ""}
                    onChange={getdata}

                    />
                    <p style={{ color: "red" }}>{errors.amount}</p> 



                </table>


                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Lightfrom;
