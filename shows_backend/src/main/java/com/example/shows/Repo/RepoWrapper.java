package com.example.shows.Repo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.example.shows.Model.*;

import java.util.*;

@Component
public class RepoWrapper {
	
	@Autowired
	RepoInterface repoObj;
	
	@Autowired
	RepoInterfaceEpisode repoObjEpi;
	
	public List<ShowEntity> getAllShows(){
		return repoObj.findAll();
	}
	
	public ShowEntity getShowById(int id) {
		Iterable<Integer> idIter = java.util.Arrays.asList(id);
		return repoObj.findAllById(idIter).get(0);
	}
	
	public List<EpisodeEntity> getAllEpisodes(){
		return repoObjEpi.findAll();
	}
	

	public EpisodeEntity getEpisodeById(int id) {
		Iterable<Integer> idIter = java.util.Arrays.asList(id);
		return repoObjEpi.findAllById(idIter).get(0);
	}
	
	public ShowEntity getShowByName(String name) {
		return repoObj.getShowByName(name);
	}
	
	public List<EpisodeEntity> getEpisodeByShow(String name){
		return repoObjEpi.getEpisodeByShowName(name);
	}
	
	public EpisodeEntity getEpisodeDetail(String name, int season, int episode) {
		return repoObjEpi.getEpisodeDetail(name, season, episode);
	}
	
	public EpisodeEntity getPrevNextEpisode(String name, int season, int episode, int direction) {
		if(direction==-1) {
			if(episode==1) {
				return repoObjEpi.getEpisodeDetail(name, season-1, episode);
			}
			return repoObjEpi.getEpisodeDetail(name, season, episode-1);
		}
		else {
			if(repoObjEpi.getEpisodeDetail(name, season, episode+1)==null) {
				if(repoObj.getShowByName(name).getSeasons()==season+1) {
					return null;
				}
				return repoObjEpi.getEpisodeDetail(name, season+1, 1);
			}
			return repoObjEpi.getEpisodeDetail(name, season, episode+1);
		}
		
	}
}
