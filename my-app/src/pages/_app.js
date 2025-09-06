import "@/styles/globals.css";

import Layouts from "../components/layouts/Layouts";

export default function App({ Component, pageProps }) {
  return(
    <Layouts>
      <Component {...pageProps} />
    </Layouts>
  )
}
/*
🔍 এখানে কী হচ্ছে:

Component: যেই পেজ তুই ভিজিট করছিস (যেমন index.js, about.js)

pageProps: সেই পেজে যদি কোনো data বা props লাগে, সেটা এখানে আসে

<Layout>: সব পেজকে ঘিরে রাখে—যেমন <Navbar />, {children}, <Footer />*/