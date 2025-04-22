<?php

namespace App\Http\Controllers;

use App\Models\Question;
use App\Models\Round;
use Inertia\Inertia;

class QuizController extends Controller
{
    public function show()
    {
        // by updated date
        $rounds = Round::orderBy('updated_at', 'desc')->get();
        $data = [];
        foreach ($rounds as $index => $round) {
            $no_of_questions = $round->type == 'rapid_fire' ? 20 : 8;
            // take random questions
            $questions = Question::where('round_id', $round->id)->inRandomOrder()->take($no_of_questions)->get();
            $round->questions = $questions;
            $questionData = [];

            foreach ($questions as $question) {
                $q_data = [
                    'question' => $question->question,
                    'options' => $question->options,
                    'answer' => $question->options[$question->answer],
                    // image with full path
                    'image' => $question->image ? asset('storage/' . $question->image) : null,
                ];
                array_push($questionData, $q_data);
            }

            // Add the round to the data array
            $items = [
                'round' => $index,
                'type' => $round->type,
                'round_name' => $round->name,
                'round_description' => $round->description,
                'total_questions' => collect($questionData)->count(),
                'questions' => $questionData,
            ];

            array_push($data, $items);
        }
        return Inertia::render('Quiz', ['data' => $data]);
    }
}
