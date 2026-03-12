<?php

use App\Http\Controllers\Api\NoteApiController;
use Illuminate\Support\Facades\Route;

Route::resource('notes', NoteApiController::class);