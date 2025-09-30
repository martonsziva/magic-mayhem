import * as ex from 'excalibur';

// Import images (works with Vite/webpack)
import impImg from '../../assets/img/imp.png';
import bulletImg from '../../assets/img/bullet.png';
import turretImg from '../../assets/img/turret.png';
import golemImg from '../../assets/img/golem_v2.png';
import batImg from '../../assets/img/bat.png';
import megaGolemImg from '../../assets/img/mega_golem.png';
import playerImg from '../../assets/img/player.png';
import multiShooterImg from '../../assets/img/multi_shooter_turret.png';

export const Resources = {
  Imp: new ex.ImageSource(impImg),
  Bullet: new ex.ImageSource(bulletImg),
  Turret: new ex.ImageSource(turretImg),
  Golem: new ex.ImageSource(golemImg),
  Bat: new ex.ImageSource(batImg),
  MegaGolem: new ex.ImageSource(megaGolemImg),
    Player: new ex.ImageSource(playerImg),
    MultiShooter: new ex.ImageSource(multiShooterImg),
};

// Loader that preloads everything
export const loader = new ex.Loader(Object.values(Resources));
