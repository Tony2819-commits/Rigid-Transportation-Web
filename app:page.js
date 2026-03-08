export default function Home() {
  return (
    <main style={{fontFamily: "Arial, sans-serif", margin: 0, padding: 0}}>
      
      {/* HERO SECTION */}
      <section
        style={{
          height: "80vh",
          backgroundImage: "url('/images/hero-rain.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center"
        }}
      >
        <div style={{background: "rgba(0,0,0,0.55)", padding: "40px", borderRadius: "10px"}}>
          <h1 style={{fontSize: "48px", marginBottom: "10px"}}>
            RIGID TRANSPORTATION
          </h1>
          <p style={{fontSize: "20px"}}>
            Reliable Flatbed Transportation Across the United States
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{padding: "60px 20px", textAlign: "center"}}>
        <h2 style={{fontSize: "32px", marginBottom: "40px"}}>Our Services</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
          maxWidth: "1000px",
          margin: "auto"
        }}>

          <div>
            <img src="/images/steel-bins.jpg" style={{width: "100%", borderRadius: "8px"}} />
            <h3>Steel Transportation</h3>
            <p>Safe and efficient hauling of steel products and materials.</p>
          </div>

          <div>
            <img src="/images/pipe-load.jpg" style={{width: "100%", borderRadius: "8px"}} />
            <h3>Pipe & Industrial Freight</h3>
            <p>Experienced handling of large pipe loads and industrial cargo.</p>
          </div>

          <div>
            <img src="/images/truck-dock.jpg" style={{width: "100%", borderRadius: "8px"}} />
            <h3>Heavy Machinery</h3>
            <p>Reliable transportation of heavy equipment and machinery.</p>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section style={{background: "#111", color: "white", padding: "60px 20px", textAlign: "center"}}>
        <h2 style={{fontSize: "32px", marginBottom: "20px"}}>About RIGID Transportation</h2>
        <p style={{maxWidth: "700px", margin: "auto", lineHeight: "1.6"}}>
          RIGID Transportation LLC is a flatbed carrier based in Humble, Texas.
          We specialize in hauling steel, pipe, heavy machinery, and industrial freight
          across the continental United States with reliability, safety, and professionalism.
        </p>
      </section>

      {/* CONTACT */}
      <section style={{padding: "60px 20px", textAlign: "center"}}>
        <h2 style={{fontSize: "32px", marginBottom: "20px"}}>Contact Us</h2>
        <p>Email: contact@rigidtransportation.com</p>
        <p>Phone: (555) 555-5555</p>
        <p>Humble, Texas</p>
      </section></main>
  );
}

