package com.example.shows.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.shows.Service.ShowService;
import com.example.shows.Model.*;
import java.util.*;

@CrossOrigin
@RestController
public class MainController {
	
	@Autowired
	ShowService service;
	
	@GetMapping("/")
	public String welcomePage() {
		return "Hello World, Welcome to DTV!";
	}
	
	//Get all shows
	@GetMapping("/shows")
	public List<ShowEntity> getAllShows(){
		return service.getAllShows();
	}
	
	//Get shows by id
	@GetMapping("/show/{id}")
	public ShowEntity getShowById(@PathVariable int id) {
		return service.getShowById(id);
	}
	
	//Get all episodes
	@GetMapping("/episodes")
	public List<EpisodeEntity> getAllEpisodes(){
		return service.getAllEpisodes();
	}
	
	//Get show by id
	@GetMapping("/episodes/{id}")
	public EpisodeEntity getEpisodeById(@PathVariable int id) {
		return service.getEpisodeById(id);
	}
	
	
	//Get Show by name
	@GetMapping("/show/search")
	public ShowEntity getShowByName(@RequestParam String name) {
		return service.getShowByName(name);
	}
	
	
	//Get episodes by show name
	@GetMapping("/episodes/show")
	public List<EpisodeEntity> getEpisodeByShow(@RequestParam String name){
		return service.getEpisodeByShow(name);
	}
	
	//Get episode details by showname season number and episode number
	@GetMapping("/episodes/search")
	public EpisodeEntity getEpisodeDetail(@RequestParam String name, @RequestParam int season, @RequestParam int episode) {
		return service.getEpisodeDetail(name, season, episode);
	}
	//Get next and prev episode
	@GetMapping("episodes/trav")
	public EpisodeEntity getPrevNextEpisode(@RequestParam String name, @RequestParam int season, @RequestParam int episode, @RequestParam int direction) {
		return service.getPrevNextEpisode(name, season, episode, direction);
	}
}
