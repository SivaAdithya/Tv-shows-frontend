package com.example.shows.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.shows.Model.*;
import com.example.shows.Repo.RepoWrapper;

import java.util.*;

@Service
public class ShowService {
	
	@Autowired
	RepoWrapper repo;
	
	public List<ShowEntity> getAllShows(){
		return repo.getAllShows();
	}
	
	public ShowEntity getShowById(int id) {
		return repo.getShowById(id);
	}
	
	public List<EpisodeEntity> getAllEpisodes(){
		return repo.getAllEpisodes();
	}
	
	public EpisodeEntity getEpisodeById(int id) {
		return repo.getEpisodeById(id);
	}
	
	public ShowEntity getShowByName(String name) {
		return repo.getShowByName(name);
	}
	
	public List<EpisodeEntity> getEpisodeByShow(String name){
		return repo.getEpisodeByShow(name);
	}
	
	public EpisodeEntity getEpisodeDetail(String name, int season, int episode) {
		return repo.getEpisodeDetail(name, season, episode);
	}
	
	public EpisodeEntity getPrevNextEpisode(String name, int season, int episode, int direction) {
		return repo.getPrevNextEpisode(name, season, episode, direction);
	}
}
