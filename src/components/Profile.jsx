import ProfilePicture from './ProfilePicture';
import AboutMe from './Aboutme';
import Skills from './Skills';
import Button from './Button';

function Profile() {
  return (
    <div className="myprofile">
      <ProfilePicture />
      <div className="myprofileinfo">
      <AboutMe />
      
      <Skills />
      <Button />
      </div>
    </div>
  );
}

export default Profile;
