import awsIcon from "../assets/icons/aws.png";
import hooliIcon from "../assets/icons/hooli.png";
import lyftIcon from "../assets/icons/lyft.png";
import robinhoodIcon from "../assets/icons/sapka.png";
import redditIcon from "../assets/icons/uzaylı.png";
import stripeIcon from "../assets/icons/stripe.png";

const LogoCloud = () => {
  const logos = [
    { name: 'Hooli', src: hooliIcon },
    { name: 'Lyft', src: lyftIcon },
    { name: 'Robinhood', src: robinhoodIcon },
    { name: 'Stripe', src: stripeIcon },
    { name: 'AWS', src: awsIcon },
    { name: 'Reddit', src: redditIcon },
  ];

  return (
    <section className="w-full bg-[#FAFAFA] border-t border-gray-100">
      
      {/* LOGO CONTAINER */}
      <div
        style={{
          width: '100%',
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '30px 20px',
        }}
      >
        
        {/* LOGOLAR */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '90px',
          }}
        >
          {logos.map((logo) => (
            <div
              key={logo.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100px',
                height: '55px',
                flexShrink: 0,
              }}
            >
              <img
                src={logo.src}
                alt={`${logo.name} logo`}
                style={{
                  maxWidth: '100px',
                  maxHeight: '45px',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain',
                  filter: 'grayscale(100%)',
                  opacity: 0.65,
                }}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


export default LogoCloud;