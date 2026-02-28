<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Movie;

class MovieSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         $movies = [

            // Romance
            [
                'title' => 'Love Between Fairy and Devil',
                'category' => 'Romance',
                'poster_path' => '/posters/love-between-fairy-and-devil.jpg',
                'release_year' => '2022',
                'rating' => 8.7,
                'description' => 'A fairy and a devil lord swap bodies and discover an ancient entanglement between their fates.',
                'is_favorite' => false,
            ],
            [
                'title' => 'Meteor Garden',
                'category' => 'Romance',
                'poster_path' => '/posters/meteor-garden.jpg',
                'release_year' => '2018',
                'rating' => 7.9,
                'description' => 'An ordinary girl enters an elite university and falls into the orbit of the most powerful clique on campus.',
                'is_favorite' => false,
            ],
            [
                'title' => 'Put Your Head on My Shoulder',
                'category' => 'Romance',
                'poster_path' => '/posters/put-your-head-on-my-shoulder.jpg',
                'release_year' => '2019',
                'rating' => 8.2,
                'description' => 'A physics genius and a lost college senior share an apartment and slowly fall in love.',
                'is_favorite' => false,
            ],

            // Xianxia
            [
                'title' => 'Love in the Clouds',
                'category' => 'Xianxia',
                'poster_path' => '/posters/love-clouds.jpg',
                'release_year' => '2025',
                'rating' => 9.7,
                'description' => 'A ruthless warrior dons a disguise to get revenge on the ex-convict who bested her',
                'is_favorite' => false,
            ],
            [
                'title' => 'Love of the Divine Tree',
                'category' => 'Xianxia',
                'poster_path' => '/posters/divine-tree.jpg',
                'release_year' => '2025',
                'rating' => 8.8,
                'description' => 'Her disciple helps her reincarnate, and falls in love with her new self.',
                'is_favorite' => false,
            ],
            [
                'title' => 'Ancient Love Poetry',
                'category' => 'Xianxia',
                'poster_path' => '/posters/ancient-love-poetry.jpg',
                'release_year' => '2021',
                'rating' => 8.4,
                'description' => 'A powerful god and a mortal woman are bound together across lifetimes by an unbreakable vow.',
                'is_favorite' => false,
            ],

            // Historical
            [
                'title' => 'Youthful Glory',
                'category' => 'Historical',
                'poster_path' => '/posters/youthful-glory.jpg',
                'release_year' => '2025',
                'rating' => 9.4,
                'description' => 'A prince comes home from war determined to root out corruption. He falls into an arranged marriage.',
                'is_favorite' => false,
            ],
            [
                'title' => 'Prisoner of Beauty',
                'category' => 'Historical',
                'poster_path' => '/posters/prisoner-beauty.jpg',
                'release_year' => '2025',
                'rating' => 8.5,
                'description' => 'A clever woman forced into a strategic marriage with rival warlord Wei Shao to unite their families.',
                'is_favorite' => false,
            ],

            // Modern
            [
                'title' => 'The Best Thing',
                'category' => 'Modern',
                'poster_path' => '/posters/best-thing.jpg',
                'release_year' => '2025',
                'rating' => 9.0,
                'description' => 'A hotel manager with insomnia and a traditional Chinese medicine doctor who find healing, connection, and love',
                'is_favorite' => false,
            ],
            [
                'title' => 'Falling into your Smile',
                'category' => 'Modern',
                'poster_path' => '/posters/smiling.jpg',
                'release_year' => '2021',
                'rating' => 8.9,
                'description' => 'Tong Yao joins the ZGDX team, replacing a player to become the first female professional gamer in the China region.',
                'is_favorite' => false,
            ],
        ];

        foreach ($movies as $movie) {
            Movie::create($movie);
        }
    }
}
