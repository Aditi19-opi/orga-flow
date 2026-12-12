import { Route, Routes } from "react-router-dom";
import { StoreProvider } from "./context/StoreProvider";
import Home from "./pages/Home";
import Collections from "./pages/Collections";
import BouquetDetail from "./pages/BouquetDetail";
import Occasions from "./pages/Occasions";
import Gifts from "./pages/Gifts";
import Weddings from "./pages/Weddings";
import Rewards from "./pages/Rewards";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Account from "./pages/Account";
import About from "./pages/About";
import CustomerCare from "./pages/CustomerCare";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <StoreProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/bouquets/:id" element={<BouquetDetail />} />
        <Route path="/occasions" element={<Occasions />} />
        <Route path="/occasions/:slug" element={<Occasions />} />
        <Route path="/gifts" element={<Gifts />} />
        <Route path="/weddings" element={<Weddings />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<About />} />
        <Route path="/care" element={<CustomerCare />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </StoreProvider>
  );
}

export default App;
