import { teamMembers } from '../data/team';

const Dossier = ({ id, name, role, image, imageLoading }) => (
  <article className="dossier">
    <header className="dossier__head">
      <span>{id}</span>
      <span className="dossier__status"><i /> Active</span>
    </header>
    <div className="dossier__frame">
      <img src={image} alt={name} loading={imageLoading} decoding="async" width="560" height="560" />
      <span className="dossier__stamp">{role}</span>
    </div>
    <h3 className="dossier__name">{name}</h3>
  </article>
);

const Team = () => (
  <section id="team" className="team">
    <div className="team__heading">
      <p className="eyebrow">02 / Active cell</p>
      <h2>Two operators.<br /><span>One cell.</span></h2>
    </div>
    <div className="team__grid">
      {teamMembers.map((member) => <Dossier key={member.name} {...member} />)}
    </div>
  </section>
);

export default Team;
