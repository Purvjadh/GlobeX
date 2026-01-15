import { useEffect, useTransition,useState, use} from "react"
import { getCountryData } from "../../api/postApi"
import { CountryCard } from "./CountryCard";

export const CountrySection = () => {
  const [loading, setLoading] = useState(true);
  const [countries,setCountries]=useState()

  useEffect(() => {
    // 1. Create the function
    const fetchData = async () => {
      try {
        const res = await getCountryData();
        console.log("Data found:", res.data); // This will show now!
        setCountries(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    // 2. Call the function
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

 

  return (
    <section className="country-section">
      <ul className="grid grid-four-cols">
         {
          countries.map((countryInfo,index) => (
            <CountryCard country={countryInfo} key={index}/>
          ) )
         }
      </ul>
    </section>
  )
};