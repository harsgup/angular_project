import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Banner } from './banner/banner';
import { Filter } from './filter/filter';
import { Search } from './search/search';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,
    Banner,
    Filter,
    Search
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
users: any[] = [
  {
    id: '1',
    personalityName: 'Socrates',
    personalityQuote: 'the only true wisdom is in knowing you know nothing.',
    personalityImage: 'https://media.gettyimages.com/id/122215060/photo/unspecified-herm-of-socrates-greek-philosopher-roman-copy-after-a-greek-original-from-second.jpg?s=612x612&w=0&k=20&c=NSSlWq3AJHz1ToM5ttXBm2lA9YaWSkTdZuif9unSras=',
    likeCount: 245,
    unlikeCount: 12,
    userLikeState: 'NONE'
  },
  {
    id: '2',
    personalityName: 'Albert Einstein',
    personalityQuote: 'Life is like riding a bicycle. To keep your balance you must keep moving.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/500px-Albert_Einstein_Head_cleaned.jpg',
    likeCount: 582,
    unlikeCount: 23,
    userLikeState: 'NONE'
  },
  {
    id: '3',
    personalityName: 'Albert Camus',
    personalityQuote: 'In the depths of winter, I finally learned that within me there lay an invincible summer.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Albert_Camus_1945_(cropped).jpg',
    likeCount: 421,
    unlikeCount: 18,
    userLikeState: 'NONE'
  },
  {
    id: '4',
    personalityName: 'Arthur Schopenhauer',
    personalityQuote: 'Boundless compassion for all living beings is the surest and most certain guarantee of pure moral conduct, and needs no casuistry.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Arthur_Schopenhauer_Portrait_by_Ludwig_Sigismund_Ruhl_1815.jpeg/960px-Arthur_Schopenhauer_Portrait_by_Ludwig_Sigismund_Ruhl_1815.jpeg',
    likeCount: 356,
    unlikeCount: 15,
    userLikeState: 'NONE'
  },
  {
    id: '5',
    personalityName: 'Osho',
    personalityQuote: 'Be — don\'t try to become. Being is enlightenment, becoming is ignorance.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Osho_Rajneesh.jpg',
    likeCount: 612,
    unlikeCount: 31,
    userLikeState: 'NONE'
  },
  {
    id: '6',
    personalityName: 'Jiddu Krishnamurti',
    personalityQuote: 'Without love the acquisition of knowledge only increases confusion and leads to self-destruction.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Jiddu_Krishnamurti_01.jpg/960px-Jiddu_Krishnamurti_01.jpg',
    likeCount: 498,
    unlikeCount: 21,
    userLikeState: 'NONE'
  },
  {
    id: '7',
    personalityName: 'Immanuel Kant',
    personalityQuote: 'Have the courage to use your own intelligence.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Immanuel_Kant_(painted_portrait).jpg',
    likeCount: 334,
    unlikeCount: 14,
    userLikeState: 'NONE'
  },
  {
    id: '8',
    personalityName: 'Karl Marx',
    personalityQuote: 'The philosophers have only interpreted the world, in various ways. The point, however, is to change it.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Karl_Marx_001_(cropped).jpg',
    likeCount: 567,
    unlikeCount: 28,
    userLikeState: 'NONE'
  },
  {
    id: '9',
    personalityName: 'Friedrich Nietzsche',
    personalityQuote: 'Without music, life would be a mistake.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Nietzsche187a.jpg',
    likeCount: 645,
    unlikeCount: 34,
    userLikeState: 'NONE'
  },
  {
    id: '10',
    personalityName: 'Plato',
    personalityQuote: 'No one should be discouraged, Theaetetus, who can make constant progress, even though it be slow.',
    personalityImage: 'https://upload.wikimedia.org/wikipedia/commons/9/96/The_statue_of_Plato_on_October_25,_2019.jpg',
    likeCount: 523,
    unlikeCount: 26,
    userLikeState: 'NONE'
  }
];

  totalLikes = this.users.length;
  likes : number = 0;
  dislikes: number = 0;
  likesCount(): number {
    for (let user of this.users){
      if(user.userLikeState === 'LIKED'){
        this.likes++;
      }
    }
    return this.likes;

  }

  onFilterChanged(){
    console.log("Filter changed");
  }

  // product= {
  // productName: 'eCommune',
  // productTagline: 'Revolutionizing Community Living',
  // productDescription: 'eCommune is a comprehensive ource sharing',
  // productPrice: 6999, // Price in INR
  // discountPercentage: 20, // 20% discount
  // pImage: '/images/companylogo.png',
  //  inStock: 0
  // }
  // name = '';
  // counter = 0;

  //  discountedPrice(): number {
  //   return this.product.productPrice-(this.product.productPrice*this.product.discountPercentage/100);
  // }

  // buyNow(){
  //   console.log("Buy Now clicked for", this.product.productName);
  //   // Implement buy now functionality here
  // }
  // changeName(event: any){
  //   this.name = event.target.value;
  // }
  // increment(){
  //   if(this.counter < this.product.inStock)
  //   this.counter++;
  // }
  // decrement(){
  //   if(this.counter>0){
  //     this.counter --;
  //   }
    
  // }

}
