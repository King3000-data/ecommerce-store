const Footer = () => {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto py-10">
        <p className="text-center text-xs text-black">
          &copy; {new Date().getFullYear()} Demo storefront. Payments run in Stripe test mode and no orders are shipped.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
