import * as ex from 'excalibur';

import impImg from '../../assets/img/imp.png';
import bulletImg from '../../assets/img/bullet.png';
import singleShooterImg from '../../assets/img/single_shooter_turret.png';
import golemImg from '../../assets/img/golem.png';
import batImg from '../../assets/img/bat.png';
import megaGolemImg from '../../assets/img/mega_golem.png';
import superBatImg from '../../assets/img/super_bat.png';
import superMegaGolemImg from '../../assets/img/super_mega_golem.png'
import playerImg from '../../assets/img/player.png';
import multiShooterImg from '../../assets/img/multi_shooter_turret.png';
import bombShooterImg from '../../assets/img/bomb_shooter_turret.png';
import sniperShooterImg from '../../assets/img/sniper_shooter_turret.png';
import gemTurretImg from '../../assets/img/gem_turret.png';
import singleShooterUpgradedImg from '../../assets/img/single_shooter_turret_upgraded.png';
import multiShooterUpgradedImg from '../../assets/img/multi_shooter_turret_upgraded.png';
import bombShooterUpgradedImg from '../../assets/img/bomb_shooter_turret_upgraded.png';
import sniperShooterUpgradedImg from '../../assets/img/sniper_shooter_turret_upgraded.png';
import gemTurretUpgradedImg from '../../assets/img/gem_turret_upgraded.png';

import bombImg from '../../assets/img/bomb.png';
import explosionImg from '../../assets/img/explosion.png';
import gemImg from '../../assets/img/gem.png';

// central resource manager for game assets
export const Resources = {
    //player
    Player: new ex.ImageSource(playerImg),
    //enemies
    Imp: new ex.ImageSource(impImg),
    Golem: new ex.ImageSource(golemImg),
    Bat: new ex.ImageSource(batImg),
    MegaGolem: new ex.ImageSource(megaGolemImg),
    SuperBat: new ex.ImageSource(superBatImg),
    SuperMegaGolem: new ex.ImageSource(superMegaGolemImg),
    //turrets
    SingleShooter: new ex.ImageSource(singleShooterImg),
    MultiShooter: new ex.ImageSource(multiShooterImg),
    BombShooter: new ex.ImageSource(bombShooterImg),
    SniperShooter: new ex.ImageSource(sniperShooterImg),
    GemTurret: new ex.ImageSource(gemTurretImg),
    //turrets upgraded
    SingleShooterUpgraded: new ex.ImageSource(singleShooterUpgradedImg), 
    MultiShooterUpgraded: new ex.ImageSource(multiShooterUpgradedImg),
    BombShooterUpgraded: new ex.ImageSource(bombShooterUpgradedImg),
    SniperShooterUpgraded: new ex.ImageSource(sniperShooterUpgradedImg),
    GemTurretUpgraded: new ex.ImageSource(gemTurretUpgradedImg),
    //projectiles
    Bullet: new ex.ImageSource(bulletImg),
    Bomb: new ex.ImageSource(bombImg),
    //animations
    Explosion: new ex.ImageSource(explosionImg),
    //other
    Gem: new ex.ImageSource(gemImg)
};

// load all resources before game start
export const loader = new ex.Loader(Object.values(Resources));