import { useState } from "react";

function AddProduct() {

  const [product, setProduct] = useState({
    title: "",
    description: "",
    exchange: ""
  });


  function handleChange(e) {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  }


  function submit(e) {
    e.preventDefault();

    console.log(product);

    alert("Зар амжилттай нэмэгдлээ!");
  }


  return (
    <div>

      <h2>➕ Зар нэмэх</h2>


      <form onSubmit={submit}>

        <input
          name="title"
          placeholder="Барааны нэр"
          onChange={handleChange}
        />


        <textarea
          name="description"
          placeholder="Тайлбар"
          onChange={handleChange}
        />


        <input
          name="exchange"
          placeholder="Ямар бараагаар солих вэ?"
          onChange={handleChange}
        />


        <button>
          Зар нийтлэх
        </button>

      </form>

    </div>
  );
}


export default AddProduct;