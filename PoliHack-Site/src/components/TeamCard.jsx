import { InstagramOutlined, FacebookFilled, LinkedinFilled } from "@ant-design/icons";

export default function TeamCard({ name, role, image, instagram, facebook, linkedin }) {
  return (
    <div className="card w-100 mb-4 p-3 text-white team-card">
      <div className="image-container">
    <div className="image-circle">
        <img src={image} alt={name} />
    </div>
  </div>
      <div className="card-body">
        <h3 className="card-title text-center mt-2">{name}</h3>
        <p className="card-text text-center">{role}</p>
        <div className="d-flex justify-content-center">
          <a href={instagram} target="_blank" rel="noopener noreferrer" className="team-instagram">
            <InstagramOutlined />
          </a>
          <a href={facebook} target="_blank" rel="noopener noreferrer" className="team-facebook">
            <FacebookFilled />
          </a>
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="team-linkedin"
              aria-label={`${name} on LinkedIn`}
            >
              <LinkedinFilled />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
