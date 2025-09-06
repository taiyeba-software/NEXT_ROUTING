
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

// ✅ এখানে children কে props থেকে নিচ্ছি
export default function Layouts({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
