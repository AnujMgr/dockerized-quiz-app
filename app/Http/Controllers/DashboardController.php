<?php

namespace App\Http\Controllers;

use App\Models\Question;
use App\Models\Round;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $totalQuestions = Question::count();
        $totalRounds = Round::count();
        return view('backend.dashboard', compact('totalQuestions', 'totalRounds'));
    }
}
