import { Component, OnInit } from '@angular/core';
import { Rating } from "../compartidos/componentes/rating/rating";
import { ListadoPeliculas } from "../peliculas/listado-peliculas/listado-peliculas";

@Component({
  selector: 'app-landing-page',
  imports: [Rating, ListadoPeliculas],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage implements OnInit {
  ngOnInit(): void {
      setTimeout(()=>{
      this.peliculasEnCines = [{
        titulo: 'Inside Out 2',
        fechaLanzamiento: new Date(),
        precio: 1400.99,
        poster: 'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg?20240514232832'
      },
      {
        titulo: 'Moana 2',
        fechaLanzamiento: new Date('2016-05-03'),
        precio: 300.99,
        poster: 'https://upload.wikimedia.org/wikipedia/en/7/73/Moana_2_poster.jpg'
      },
      {
        titulo: 'Bad Boys: Ride or Die',
        fechaLanzamiento: new Date('2016-05-03'),
        precio: 300.99,
        poster: 'https://upload.wikimedia.org/wikipedia/en/8/8b/Bad_Boys_Ride_or_Die_%282024%29_poster.jpg'
      }];

      this.peliculasProximosEstrenos = [{
        titulo: 'Deadpool & Wolverine',
        fechaLanzamiento: new Date('2016-05-03'),
        precio: 300.99,
        poster: 'https://upload.wikimedia.org/wikipedia/en/4/4c/Deadpool_%26_Wolverine_poster.jpg'
      },
      {
        titulo: 'Oppenheimer',
        fechaLanzamiento: new Date('2016-05-03'),
        precio: 300.99,
        poster: 'https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg'
      },
      {
        titulo: 'The Flash',
        fechaLanzamiento: new Date('2016-05-03'),
        precio: 300.99,
        poster: 'https://upload.wikimedia.org/wikipedia/en/7/73/The_Flash_season_1.jpg'
      }];
    },1000)
  }

  peliculasEnCines! : any[];
  peliculasProximosEstrenos! : any[];
}
