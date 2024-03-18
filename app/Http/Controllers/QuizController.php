<?php

namespace App\Http\Controllers;

use App\DataTables\QuestionsDataTable;
use App\Models\Question;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    //
    public function index()
    {
        info(Question::all());
        return view('backend.dashboard');
    }

    public function show($id)
    {
        return view('quiz', ['id' => $id]);
    }


    public function questions(QuestionsDataTable $dataTable)
    {
        return $dataTable->render('backend.questions.index');
    }

    // public function questions()
    // {


    //     return view('backend.questions.index');
    // }

    public function rounds()
    {
        return view('backend.rounds.index');
    }
}
