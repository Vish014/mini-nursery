interface BannerProps {
  children: React.ReactNode;
}

const Banner = ({ children }: BannerProps) => {
  return (
    <div className="container-fluid mb-4">
      <div className="bg-light rounded-3 p-4 shadow-sm">
        {children}
      </div>
    </div>
  );
};

export default Banner;